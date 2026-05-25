import { useEffect, useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  TextInput,
  Dimensions
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  Pill,
  ShieldAlert,
  Flame,
  Droplets,
  Activity,
  Heart,
  Sparkles,
  Layers,
  Wind,
  Brain,
  Smile,
  MoreHorizontal,
  Lock,
  AlertTriangle,
  Syringe,
  Grid,
  Search,
  Sliders,
  ChevronDown,
  ChevronUp,
  Star,
  GitBranch,
  Stethoscope
} from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { AnimatedPressableCard } from '../AnimatedPressableCard';
import { AnimatedFavoriteButton } from '../AnimatedFavoriteButton';
import { AnimatedListItem } from '../AnimatedListItem';
import { AnimatedFilterChip } from '../AnimatedFilterChip';

import { EmptyState } from '../EmptyState';
import { ScreenContainer } from '../ScreenContainer';
import { Category } from '../../types/content';
import { RootStackParamList } from '../../navigation/types';
import {
  Medication,
  MedicationFilter
} from '../../types/medication';
import {
  searchMedications
} from '../../services/medicationsService';
import {
  sharedStyles,
  spacing,
  typography,
  useAppTheme,
  type AppThemeColors
} from '../../theme';

type MedicationsCategoryContentProps = {
  category: Category;
  favoriteIds: string[];
  onOpenItem: (itemId: string) => void;
  onToggleFavorite: (itemId: string) => void;
};

type QuickFilter = {
  id: MedicationFilter;
  label: string;
  icon: any;
  color: string;
};

// Quick filters based on design requirements
const quickFilters: QuickFilter[] = [
  { id: 'todos', label: 'Todos', icon: Grid, color: '#14B8A6' },
  { id: 'altoRisco', label: 'Alto risco', icon: AlertTriangle, color: '#EF4444' },
  { id: 'controlado', label: 'Controlados', icon: Lock, color: '#F59E0B' },
  { id: 'injetavel', label: 'Injetáveis', icon: Syringe, color: '#8B5CF6' }
];

// Definition of therapeutic classes for accordions
type TherapeuticClassDef = {
  id: string;
  name: string;
  icon: any;
  iconColor: string;
  dbGroups: string[];
};

const THERAPEUTIC_CLASSES: TherapeuticClassDef[] = [
  {
    id: 'analgesicos',
    name: 'Analgésicos e antitérmicos',
    icon: Pill,
    iconColor: '#10B981', // Green
    dbGroups: ['Analgésicos e antitérmicos']
  },
  {
    id: 'antibioticos',
    name: 'Antibióticos',
    icon: ShieldAlert,
    iconColor: '#3B82F6', // Blue
    dbGroups: ['Antibióticos', 'Antifúngicos', 'Antivirais']
  },
  {
    id: 'antiinflamatorios',
    name: 'Anti-inflamatórios',
    icon: Flame,
    iconColor: '#EF4444', // Red
    dbGroups: ['Anti-inflamatórios']
  },
  {
    id: 'antiemeticos',
    name: 'Antieméticos',
    icon: Droplets,
    iconColor: '#06B6D4', // Cyan
    dbGroups: ['Antieméticos']
  },
  {
    id: 'anticoagulantes',
    name: 'Anticoagulantes',
    icon: Activity,
    iconColor: '#EC4899', // Pink
    dbGroups: ['Anticoagulantes e antiagregantes']
  },
  {
    id: 'cardiovasculares',
    name: 'Cardiovasculares',
    icon: Heart,
    iconColor: '#F43F5E', // Rose
    dbGroups: ['Anti-hipertensivos', 'Diuréticos', 'Cardiovasculares e emergência']
  },
  {
    id: 'endocrinos',
    name: 'Endócrinos',
    icon: Sparkles,
    iconColor: '#F59E0B', // Amber
    dbGroups: ['Antidiabéticos e insulinas', 'Corticoides']
  },
  {
    id: 'gastrointestinais',
    name: 'Gastrointestinais',
    icon: Layers,
    iconColor: '#D97706', // Orange
    dbGroups: ['Gastrointestinais']
  },
  {
    id: 'respiratorios',
    name: 'Respiratórios',
    icon: Wind,
    iconColor: '#8B5CF6', // Violet
    dbGroups: ['Broncodilatadores e respiratórios', 'Antialérgicos']
  },
  {
    id: 'neurologicos',
    name: 'Neurológicos',
    icon: Brain,
    iconColor: '#A855F7', // Purple
    dbGroups: ['Neurológicos e psiquiátricos', 'Sedação, anestesia e UTI']
  },
  {
    id: 'dermatologicos',
    name: 'Dermatológicos',
    icon: Smile,
    iconColor: '#14B8A6', // Teal
    dbGroups: ['Dermatológicos e tópicos']
  },
  {
    id: 'outros',
    name: 'Outros',
    icon: MoreHorizontal,
    iconColor: '#6B7280', // Gray
    dbGroups: [
      'Eletrólitos, soluções e reposição',
      'Vitaminas e minerais',
      'Obstetrícia e ginecologia',
      'Pediatria e neonatologia',
      'Oftálmicos e otológicos',
      'Antissépticos e soluções de uso hospitalar'
    ]
  }
];

export function MedicationsCategoryContent({
  category,
  favoriteIds,
  onOpenItem,
  onToggleFavorite
}: MedicationsCategoryContentProps) {
  const { colors, isDark } = useAppTheme();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const styles = useMemo(() => getStyles(colors, isDark), [colors, isDark]);

  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<MedicationFilter>('todos');
  const [medications, setMedications] = useState<Medication[]>([]);
  const [loading, setLoading] = useState(true);

  // Expanded accordion groups management
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({
    analgesicos: true // Starts with Analgésicos open by default
  });

  const favoriteSet = useMemo(() => new Set(favoriteIds), [favoriteIds]);

  // Load medications based on query and filter
  useEffect(() => {
    let active = true;

    async function loadMedications() {
      setLoading(true);
      const rows = await searchMedications({
        favoriteIds,
        filter: activeFilter,
        query
      });

      if (active) {
        setMedications(rows);
        setLoading(false);
      }
    }

    loadMedications();

    return () => {
      active = false;
    };
  }, [activeFilter, favoriteIds, query]);

  // Group medications by therapeutic classes defined
  const groupedMedications = useMemo(() => {
    const groups: Record<string, Medication[]> = {};
    for (const cls of THERAPEUTIC_CLASSES) {
      groups[cls.id] = [];
    }

    for (const med of medications) {
      let assigned = false;
      for (const cls of THERAPEUTIC_CLASSES) {
        if (cls.dbGroups.includes(med.grupo)) {
          groups[cls.id].push(med);
          assigned = true;
          break;
        }
      }
      
      if (!assigned) {
        groups['outros'].push(med);
      }
    }

    return THERAPEUTIC_CLASSES.map(cls => ({
      ...cls,
      meds: groups[cls.id]
    })).filter(g => g.meds.length > 0);
  }, [medications]);

  const isSearchingOrFiltering = query.trim().length > 0 || activeFilter !== 'todos';

  const isGroupExpanded = (groupId: string) => {
    if (isSearchingOrFiltering) return true;
    return expandedGroups[groupId] ?? false;
  };

  const toggleGroup = (groupId: string) => {
    setExpandedGroups(prev => ({
      ...prev,
      [groupId]: !prev[groupId]
    }));
  };

  const collapseAll = () => {
    setExpandedGroups({});
  };

  return (
    <ScreenContainer>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Simple Header with back button */}
        <View style={styles.header}>
          <Pressable onPress={() => navigation.goBack()} style={styles.backButton} hitSlop={12}>
            <Ionicons name="arrow-back" size={24} color={colors.text} />
          </Pressable>
          <Text style={styles.headerTitle}>Medicamentos</Text>
        </View>

        {/* Hero Banner Card exactly matching mockup style */}
        <LinearGradient
          colors={isDark ? ['#101923', '#0A1118'] : ['#FFFFFF', '#F8FAFC']}
          style={[styles.heroCard, { borderColor: isDark ? 'rgba(20, 184, 166, 0.15)' : 'rgba(20, 184, 166, 0.1)' }]}
        >
          <View style={styles.heroLeft}>
            <View style={[styles.areaBadge, { backgroundColor: isDark ? 'rgba(20, 184, 166, 0.15)' : '#E6FFFA' }]}>
              <Text style={styles.areaBadgeText}>ÁREA</Text>
            </View>
            <Text style={styles.heroTitle}>Medicamentos</Text>
            <Text style={styles.heroSubtitle}>
              Consulta rápida de medicamentos para o cuidado seguro do paciente.
            </Text>
          </View>
          <HeroIllustration isDark={isDark} />
        </LinearGradient>

        {/* Search Input and Filter Button Row */}
        <View style={styles.searchRow}>
          <View style={styles.searchBar}>
            <Search color={colors.muted} size={20} style={styles.searchIcon} />
            <TextInput
              style={[styles.searchInput, { color: colors.text }]}
              placeholder="Buscar medicamento, grupo ou tag..."
              placeholderTextColor={colors.muted}
              value={query}
              onChangeText={setQuery}
            />
          </View>
          <Pressable style={styles.filterButton}>
            <Sliders color={isDark ? '#2DD4BF' : colors.primary} size={20} />
          </Pressable>
        </View>

        {/* Horizontal Chips Filters */}
        <View style={styles.filtersWrapper}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filtersScroll}
          >
            {quickFilters.map((filter) => {
              const selected = filter.id === activeFilter;
              const FilterIcon = filter.icon;
              return (
                <AnimatedFilterChip
                  active={selected}
                  activeBg={isDark ? '#14B8A6' : colors.primary}
                  inactiveBg={isDark ? '#101923' : '#FFFFFF'}
                  activeBorder={isDark ? '#14B8A6' : colors.primary}
                  inactiveBorder={isDark ? '#1F2E3D' : '#E2E8F0'}
                  key={filter.id}
                  onPress={() => setActiveFilter(filter.id)}
                  style={styles.chip}
                >
                  <FilterIcon
                    color={selected ? '#FFFFFF' : filter.color}
                    size={16}
                  />
                  <Text style={[styles.chipText, { color: selected ? '#FFFFFF' : colors.textSecondary }]}>
                    {filter.label}
                  </Text>
                </AnimatedFilterChip>
              );
            })}
          </ScrollView>
        </View>

        {/* Accordion classes list */}
        <View style={styles.accordionSection}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionLabel}>CLASSES TERAPÊUTICAS</Text>
            {!isSearchingOrFiltering && Object.keys(expandedGroups).length > 0 && (
              <Pressable onPress={collapseAll} hitSlop={8}>
                <Text style={styles.collapseAllText}>Recolher tudo</Text>
              </Pressable>
            )}
          </View>

          {groupedMedications.length > 0 ? (
            groupedMedications.map((group) => {
              const expanded = isGroupExpanded(group.id);
              const ClassIcon = group.icon;
              return (
                <View key={group.id} style={styles.accordionContainer}>
                  {/* Accordion Header */}
                  <Pressable
                    onPress={() => toggleGroup(group.id)}
                    style={[
                      styles.accordionHeader,
                      {
                        backgroundColor: isDark ? '#101923' : '#FFFFFF',
                        borderColor: isDark ? '#1F2E3D' : '#E2E8F0'
                      }
                    ]}
                  >
                    <View style={[styles.classIconWrap, { backgroundColor: group.iconColor + '15' }]}>
                      <ClassIcon color={group.iconColor} size={18} />
                    </View>
                    <View style={styles.classTitleWrap}>
                      <Text style={[styles.className, { color: colors.text }]}>{group.name}</Text>
                      <Text style={styles.classCount}>
                        {group.meds.length} medicamento{group.meds.length === 1 ? '' : 's'}
                      </Text>
                    </View>
                    {expanded ? (
                      <ChevronUp color={colors.muted} size={18} />
                    ) : (
                      <ChevronDown color={colors.muted} size={18} />
                    )}
                  </Pressable>

                  {/* Accordion Content */}
                  {expanded && (
                    <View style={styles.accordionContent}>
                      {group.meds.map((medication, idx) => (
                        <AnimatedListItem index={idx} key={medication.id}>
                          <MedicationListCard
                            favorite={favoriteSet.has(medication.id)}
                            medication={medication}
                            onOpenItem={onOpenItem}
                            onToggleFavorite={onToggleFavorite}
                            className={group.name}
                          />
                        </AnimatedListItem>
                      ))}
                    </View>
                  )}
                </View>
              );
            })
          ) : (
            <EmptyState
              message="Tente outro termo ou limpe os filtros."
              title="Nenhum medicamento encontrado"
            />
          )}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

// Vector shapes custom premium illustration for the Hero Card
function HeroIllustration({ isDark }: { isDark: boolean }) {
  return (
    <View style={illustrationStyles.container}>
      <View style={[illustrationStyles.glow, { backgroundColor: isDark ? 'rgba(20, 184, 166, 0.12)' : 'rgba(20, 184, 166, 0.06)' }]} />
      
      {/* Blister pack of tablets */}
      <View style={[illustrationStyles.blister, { backgroundColor: isDark ? '#1F2937' : '#E2E8F0', borderColor: isDark ? '#374151' : '#CBD5E1' }]}>
        <View style={illustrationStyles.blisterRow}>
          <View style={illustrationStyles.blisterDot} />
          <View style={illustrationStyles.blisterDot} />
        </View>
        <View style={illustrationStyles.blisterRow}>
          <View style={illustrationStyles.blisterDot} />
          <View style={illustrationStyles.blisterDot} />
        </View>
        <View style={illustrationStyles.blisterRow}>
          <View style={illustrationStyles.blisterDot} />
          <View style={illustrationStyles.blisterDot} />
        </View>
      </View>

      {/* Syrup/Liquid Medicine Bottle */}
      <View style={[illustrationStyles.bottle, { backgroundColor: '#14B8A6' }]}>
        <View style={[illustrationStyles.bottleCap, { backgroundColor: isDark ? '#E2E8F0' : '#F1F5F9' }]} />
        <View style={illustrationStyles.bottleNeck} />
        <View style={illustrationStyles.bottleLabel}>
          <Text style={illustrationStyles.bottlePlus}>+</Text>
        </View>
      </View>

      {/* Medicine Capsule */}
      <View style={[illustrationStyles.capsule]}>
        <View style={illustrationStyles.capsuleLeft} />
        <View style={illustrationStyles.capsuleRight} />
      </View>
    </View>
  );
}

// Medication List Card Component
function MedicationListCard({
  favorite,
  medication,
  onOpenItem,
  onToggleFavorite,
  className
}: {
  favorite: boolean;
  medication: Medication;
  onOpenItem: (itemId: string) => void;
  onToggleFavorite: (itemId: string) => void;
  className: string;
}) {
  const { colors, isDark } = useAppTheme();
  const styles = useMemo(() => getStyles(colors, isDark), [colors, isDark]);

  // Determine if it's injectable to display Syringe or Pill icon
  const isInjectable = medication.tags?.includes('injetavel') || 
                       medication.viasAdministracao?.toString().toLowerCase().includes('ev') ||
                       medication.viasAdministracao?.toString().toLowerCase().includes('iv') ||
                       medication.viasAdministracao?.toString().toLowerCase().includes('im') ||
                       medication.viasAdministracao?.toString().toLowerCase().includes('sc');
  const MedIcon = isInjectable ? Syringe : Pill;
  const primaryRoute = getPrimaryMedicationRoute(medication.viasAdministracao);

  return (
    <AnimatedPressableCard
      onPress={() => onOpenItem(medication.id)}
      style={[
        styles.medicationCard,
        {
          backgroundColor: isDark ? '#101923' : '#FFFFFF',
          borderColor: isDark ? '#1F2E3D' : '#E2E8F0'
        }
      ]}
    >
      <View style={styles.cardMain}>
        {/* Left Side: Icon */}
        <View style={[styles.medIconBox, { backgroundColor: isDark ? 'rgba(20, 184, 166, 0.1)' : '#E6FFFA' }]}>
          <MedIcon color={isDark ? '#2DD4BF' : colors.primary} size={20} />
        </View>

        {/* Center Side: Copy & Info */}
        <View style={styles.medCopy}>
          <View style={styles.medTitleRow}>
            <Text style={[styles.medName, { color: colors.text }]} numberOfLines={1}>
              {medication.nomeFarmaco}
            </Text>
          </View>
          <Text style={styles.medClass} numberOfLines={1}>{className}</Text>
          
          <View style={styles.routeRow}>
            <GitBranch color={colors.muted} size={13} style={styles.routeIcon} />
            <Text style={styles.routeText} numberOfLines={1}>
              Via principal: {primaryRoute.includes('Consultar') ? 'ver bula/protocolo' : primaryRoute}
            </Text>
          </View>
        </View>

        {/* Right Side: Tags and Favorite */}
        <View style={styles.cardRight}>
          {/* Actionable items */}
          <AnimatedFavoriteButton
            favorite={favorite}
            hitSlop={8}
            onPress={(event) => {
              event.stopPropagation();
              onToggleFavorite(medication.id);
            }}
            style={[styles.favoriteBtn, favorite && styles.favoriteBtnActive]}
          >
            <Ionicons
              color={favorite ? '#FFFFFF' : '#14B8A6'}
              name={favorite ? 'star' : 'star-outline'}
              size={14}
            />
          </AnimatedFavoriteButton>

          {/* Conditional Tags */}
          <View style={styles.tagWrapper}>
            {medication.controlado && (
              <View style={[styles.tagBadge, { borderColor: '#10B981', backgroundColor: 'rgba(16, 185, 129, 0.08)' }]}>
                <Lock size={8} color="#10B981" style={{ marginRight: 2 }} />
                <Text style={[styles.tagBadgeText, { color: '#10B981' }]}>Controlado</Text>
              </View>
            )}
            {medication.altoRisco && (
              <View style={[styles.tagBadge, { borderColor: '#EF4444', backgroundColor: 'rgba(239, 68, 68, 0.08)' }]}>
                <AlertTriangle size={8} color="#EF4444" style={{ marginRight: 2 }} />
                <Text style={[styles.tagBadgeText, { color: '#EF4444' }]}>Alto risco</Text>
              </View>
            )}
            {isInjectable && !medication.controlado && !medication.altoRisco && (
              <View style={[styles.tagBadge, { borderColor: '#8B5CF6', backgroundColor: 'rgba(139, 92, 246, 0.08)' }]}>
                <Text style={[styles.tagBadgeText, { color: '#8B5CF6' }]}>Injetável</Text>
              </View>
            )}
          </View>
        </View>
      </View>
    </AnimatedPressableCard>
  );
}

function getPrimaryMedicationRoute(value: Medication['viasAdministracao']) {
  return Array.isArray(value) ? value[0] ?? 'Consultar bula/protocolo' : value;
}

const illustrationStyles = StyleSheet.create({
  container: {
    width: 90,
    height: 90,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  glow: {
    position: 'absolute',
    width: 80,
    height: 80,
    borderRadius: 40,
    transform: [{ scale: 1.15 }],
  },
  blister: {
    position: 'absolute',
    left: 40,
    top: 10,
    width: 38,
    height: 58,
    borderRadius: 6,
    borderWidth: 1,
    padding: 5,
    justifyContent: 'space-around',
    transform: [{ rotate: '18deg' }],
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  blisterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  blisterDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#94A3B8',
    opacity: 0.7,
  },
  bottle: {
    position: 'absolute',
    left: 8,
    top: 20,
    width: 38,
    height: 52,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  bottleCap: {
    position: 'absolute',
    top: -5,
    width: 20,
    height: 5,
    borderRadius: 1,
  },
  bottleNeck: {
    position: 'absolute',
    top: -2,
    width: 14,
    height: 2,
    backgroundColor: 'rgba(0,0,0,0.15)',
  },
  bottleLabel: {
    width: 26,
    height: 22,
    borderRadius: 3,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottlePlus: {
    color: '#14B8A6',
    fontSize: 15,
    fontWeight: '900',
    marginTop: -2,
  },
  capsule: {
    position: 'absolute',
    bottom: 8,
    left: 24,
    width: 28,
    height: 12,
    borderRadius: 6,
    flexDirection: 'row',
    overflow: 'hidden',
    transform: [{ rotate: '-32deg' }],
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1.5 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
    elevation: 2,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  capsuleLeft: {
    flex: 1,
    backgroundColor: '#2DD4BF',
  },
  capsuleRight: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
});

const getStyles = (colors: AppThemeColors, isDark: boolean) =>
  StyleSheet.create({
    container: {
      flex: 1,
      marginHorizontal: -20,
      marginTop: -18,
    },
    scrollContent: {
      paddingHorizontal: 20,
      paddingTop: 18,
      paddingBottom: 140
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      marginBottom: 16,
      paddingTop: 8,
    },
    backButton: {
      width: 36,
      height: 36,
      borderRadius: 18,
      alignItems: 'flex-start',
      justifyContent: 'center'
    },
    headerTitle: {
      fontSize: 22,
      fontWeight: '900',
      color: colors.text
    },
    heroCard: {
      flexDirection: 'row',
      borderRadius: 20,
      borderWidth: 1,
      padding: 16,
      marginBottom: 20,
      justifyContent: 'space-between',
      alignItems: 'center',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: isDark ? 0.2 : 0.05,
      shadowRadius: 10,
      elevation: 4,
    },
    heroLeft: {
      flex: 1,
      paddingRight: 12,
    },
    areaBadge: {
      alignSelf: 'flex-start',
      paddingHorizontal: 8,
      paddingVertical: 3,
      borderRadius: 6,
      marginBottom: 6,
    },
    areaBadgeText: {
      color: '#14B8A6',
      fontSize: 9,
      fontWeight: '900',
      letterSpacing: 0.5,
    },
    heroTitle: {
      fontSize: 22,
      fontWeight: '900',
      color: colors.text,
      marginBottom: 4,
    },
    heroSubtitle: {
      fontSize: 12,
      fontWeight: '500',
      color: colors.textSecondary,
      lineHeight: 16,
    },
    searchRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      marginBottom: 16,
    },
    searchBar: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: isDark ? '#101923' : '#FFFFFF',
      borderWidth: 1,
      borderColor: isDark ? '#1F2E3D' : '#E2E8F0',
      borderRadius: 16,
      paddingHorizontal: 12,
      height: 48,
    },
    searchIcon: {
      marginRight: 8,
    },
    searchInput: {
      flex: 1,
      fontSize: 14,
      fontWeight: '500',
      paddingVertical: 0,
    },
    filterButton: {
      width: 48,
      height: 48,
      borderRadius: 16,
      backgroundColor: isDark ? '#101923' : '#FFFFFF',
      borderWidth: 1,
      borderColor: isDark ? '#1F2E3D' : '#E2E8F0',
      alignItems: 'center',
      justifyContent: 'center',
    },
    filtersWrapper: {
      marginBottom: 20,
    },
    filtersScroll: {
      gap: 8,
      paddingBottom: 2,
    },
    chip: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      paddingHorizontal: 14,
      paddingVertical: 8,
      borderRadius: 999,
      borderWidth: 1,
    },
    chipText: {
      fontSize: 12,
      fontWeight: '800',
    },
    accordionSection: {
      marginTop: 6,
    },
    sectionHeaderRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 12,
    },
    sectionLabel: {
      fontSize: 11,
      fontWeight: '900',
      color: colors.muted,
      letterSpacing: 0.8,
    },
    collapseAllText: {
      fontSize: 12,
      fontWeight: '800',
      color: '#14B8A6',
    },
    accordionContainer: {
      marginBottom: 10,
      borderRadius: 16,
      overflow: 'hidden',
    },
    accordionHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1,
      borderRadius: 16,
      padding: 12,
    },
    classIconWrap: {
      width: 36,
      height: 36,
      borderRadius: 10,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 12,
    },
    classTitleWrap: {
      flex: 1,
    },
    className: {
      fontSize: 14,
      fontWeight: '800',
    },
    classCount: {
      fontSize: 11,
      fontWeight: '500',
      color: colors.muted,
      marginTop: 1,
    },
    accordionContent: {
      paddingTop: 8,
      paddingLeft: 6,
      gap: 8,
    },
    medicationCard: {
      borderRadius: 16,
      borderWidth: 1,
      padding: 12,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: isDark ? 0.05 : 0.02,
      shadowRadius: 3,
      elevation: 1,
    },
    cardMain: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    medIconBox: {
      width: 36,
      height: 36,
      borderRadius: 10,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 10,
    },
    medCopy: {
      flex: 1,
      marginRight: 8,
    },
    medTitleRow: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    medName: {
      fontSize: 14,
      fontWeight: '800',
    },
    medClass: {
      fontSize: 11,
      fontWeight: '500',
      color: colors.muted,
      marginTop: 1,
    },
    routeRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 4,
    },
    routeIcon: {
      marginRight: 4,
    },
    routeText: {
      fontSize: 11,
      color: colors.textSecondary,
      fontWeight: '500',
    },
    cardRight: {
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      height: 48,
    },
    favoriteBtn: {
      width: 24,
      height: 24,
      borderRadius: 12,
      backgroundColor: isDark ? '#17222E' : '#F1F5F9',
      alignItems: 'center',
      justifyContent: 'center',
    },
    favoriteBtnActive: {
      backgroundColor: '#14B8A6',
    },
    tagWrapper: {
      flexDirection: 'row',
      gap: 4,
    },
    tagBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1,
      borderRadius: 6,
      paddingHorizontal: 5,
      paddingVertical: 2,
    },
    tagBadgeText: {
      fontSize: 8,
      fontWeight: '800',
      textTransform: 'uppercase',
    }
  });
