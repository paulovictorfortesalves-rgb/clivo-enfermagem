import React, { useState, useMemo } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Pressable,
  ScrollView,
  FlatList,
  Dimensions
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { Category, ClinicalItem } from '../types/content';
import { VaccinationItem, VaccinationAgeGroup } from '../types/vaccination';
import { parseVaccinationItem } from '../components/vaccination/VaccinationCategoryContent';

// Premium dark mode styling tokens
const vacColors = {
  background: '#07090D',
  card: '#10141A',
  cardElevated: '#171C23',
  border: '#243041',
  text: '#F6F8FB',
  textSecondary: '#D7DEE8',
  textMuted: '#8A94A6',
  primary: '#22C55E',
  primaryTranslucent: 'rgba(34, 197, 94, 0.12)',
  info: '#3B82F6',
  warning: '#FACC15',
  danger: '#EF4444',
  purple: '#A855F7'
};

type VaccinationHomeScreenProps = {
  category: Category;
  allItems: ClinicalItem[];
  favoriteIds: string[];
  items: ClinicalItem[];
  loading: boolean;
  onOpenItem: (itemId: string) => void;
  onToggleFavorite: (itemId: string) => void;
};

type FilterChipType = {
  id: string;
  label: string;
};

const filterChips: FilterChipType[] = [
  { id: 'crianca', label: 'Criança' },
  { id: 'adolescente', label: 'Adolescente' },
  { id: 'adulto', label: 'Adulto' },
  { id: 'idoso', label: 'Idoso' },
  { id: 'gestante', label: 'Gestante' },
  { id: 'profissional-saude', label: 'Prof. de saúde' },
  { id: 'atrasadas', label: 'Atrasadas' },
  { id: 'campanhas', label: 'Campanhas' }
];

const ageGroupsList = [
  { key: 'ao-nascer', title: 'Ao nascer', subtitle: '2 vacinas', icon: 'baby-outline' },
  { key: '2-meses', title: '2 meses', subtitle: '4 vacinas', icon: 'shield-checkmark-outline' },
  { key: '3-meses', title: '3 meses', subtitle: '1 vacina', icon: 'sparkles-outline' },
  { key: '4-meses', title: '4 meses', subtitle: '4 vacinas', icon: 'shield-checkmark-outline' },
  { key: '5-meses', title: '5 meses', subtitle: '1 vacina', icon: 'sparkles-outline' },
  { key: '6-meses', title: '6 meses', subtitle: '2 vacinas', icon: 'shield-checkmark-outline' },
  { key: '9-meses', title: '9 meses', subtitle: '1 vacina', icon: 'bulb-outline' },
  { key: '12-meses', title: '12 meses', subtitle: '3 vacinas', icon: 'calendar-outline' },
  { key: '15-meses', title: '15 meses', subtitle: '4 vacinas', icon: 'happy-outline' },
  { key: '4-anos', title: '4 anos', subtitle: '4 vacinas', icon: 'ribbon-outline' }
];

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CAROUSEL_CARD_WIDTH = 110;

export function VaccinationHomeScreen({
  allItems,
  favoriteIds,
  onOpenItem,
  onToggleFavorite
}: VaccinationHomeScreenProps) {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeChips, setActiveChips] = useState<string[]>([]);
  const [carouselIndex, setCarouselIndex] = useState(0);

  // Toggle category chips
  const toggleChip = (chipId: string) => {
    setActiveChips(prev => 
      prev.includes(chipId) ? prev.filter(id => id !== chipId) : [...prev, chipId]
    );
  };

  // Extract and parse items
  const vaccines = useMemo(() => {
    return allItems
      .map(item => ({ item, parsed: parseVaccinationItem(item) }))
      .filter(x => x.parsed !== null && x.parsed.category === 'vacina') as { item: ClinicalItem; parsed: VaccinationItem }[];
  }, [allItems]);

  // Filter vaccines based on query and active chips
  const filteredVaccines = useMemo(() => {
    return vaccines.filter(({ parsed, item }) => {
      const normalizedQuery = searchQuery.toLowerCase().trim();
      
      // Text search matching title, subtitle, summary or tags
      const matchesSearch = normalizedQuery === '' ||
        parsed.title.toLowerCase().includes(normalizedQuery) ||
        (parsed.subtitle ?? '').toLowerCase().includes(normalizedQuery) ||
        parsed.summary.toLowerCase().includes(normalizedQuery) ||
        parsed.tags.some(tag => tag.toLowerCase().includes(normalizedQuery));

      if (!matchesSearch) return false;

      // Active chips filters matching age groups or tags
      if (activeChips.length > 0) {
        return activeChips.every(chip => {
          if (chip === 'atrasadas') {
            return parsed.category === 'atraso-vacinal' || parsed.tags.includes('atraso');
          }
          if (chip === 'campanhas') {
            return parsed.tags.includes('campanha') || parsed.tags.includes('anual');
          }
          return parsed.ageGroups.includes(chip as VaccinationAgeGroup);
        });
      }

      return true;
    });
  }, [vaccines, searchQuery, activeChips]);

  // Featured vaccines to show in the list
  const featuredVaccines = useMemo(() => {
    // If searching or filtering, show all results.
    // Otherwise, show a subset of important ones as featured: BCG, HepB, Penta, Pneumo, Meningo C, SCR, Influenza, Covid
    if (searchQuery !== '' || activeChips.length > 0) {
      return filteredVaccines;
    }
    const featuredIds = [
      'vac-bcg',
      'vac-hepb',
      'vac-penta',
      'vac-pneumo10',
      'vac-meningoc',
      'vac-triplice',
      'vac-influenza',
      'vac-covid'
    ];
    return vaccines.filter(({ parsed }) => featuredIds.includes(parsed.id));
  }, [filteredVaccines, vaccines, searchQuery, activeChips]);

  // Render horizontal age group card
  const renderAgeCard = ({ item }: { item: typeof ageGroupsList[0] }) => (
    <Pressable
      onPress={() => navigation.navigate('VaccinationAgeCalendar', { initialAgeGroup: item.key })}
      style={styles.ageCard}
    >
      <View style={styles.ageIconContainer}>
        <Ionicons name={item.icon as any} size={20} color={vacColors.primary} />
      </View>
      <Text style={styles.ageCardTitle} numberOfLines={1}>
        {item.title}
      </Text>
      <Text style={styles.ageCardSubtitle}>
        {item.subtitle}
      </Text>
    </Pressable>
  );

  // Render vertical featured vaccine card
  const renderVaccineCard = ({ item, parsed }: { item: ClinicalItem; parsed: VaccinationItem }) => {
    const isObligatory = parsed.tags.includes('obrigatória') || parsed.tags.includes('Obrigatória');
    const isCampanha = parsed.tags.includes('campanha') || parsed.tags.includes('Campanha');
    const isGrupoEspecial = parsed.tags.includes('grupo especial') || parsed.tags.includes('Grupo especial');
    const isReforço = parsed.tags.includes('reforço') || parsed.tags.includes('Reforço');

    let tagText = 'Recomendada';
    let tagColor = vacColors.info;
    
    if (isObligatory) {
      tagText = 'Obrigatória';
      tagColor = vacColors.primary;
    } else if (isCampanha) {
      tagText = 'Campanha';
      tagColor = vacColors.warning;
    } else if (isGrupoEspecial) {
      tagText = 'Grupo especial';
      tagColor = vacColors.purple;
    } else if (isReforço) {
      tagText = 'Reforço';
      tagColor = vacColors.info;
    }

    return (
      <Pressable
        key={item.id}
        onPress={() => onOpenItem(item.id)}
        style={({ pressed }) => [
          styles.vaccineCard,
          pressed && styles.cardPressed
        ]}
      >
        <View style={styles.vaccineIconBox}>
          <Ionicons name="shield-checkmark" size={20} color={vacColors.primary} />
        </View>
        
        <View style={styles.vaccineInfo}>
          <Text style={styles.vaccineTitle} numberOfLines={1}>{parsed.title}</Text>
          <Text style={styles.vaccineSubtitle} numberOfLines={1}>
            {parsed.subtitle ?? parsed.schedule ?? 'Esquema a definir'}
          </Text>
        </View>

        <View style={styles.vaccineRight}>
          <View style={[styles.tag, { borderColor: tagColor + '40', backgroundColor: tagColor + '10' }]}>
            <Text style={[styles.tagText, { color: tagColor }]}>{tagText}</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={vacColors.textMuted} style={styles.chevron} />
        </View>
      </Pressable>
    );
  };

  const handleScroll = (event: any) => {
    const x = event.nativeEvent.contentOffset.x;
    const index = Math.round(x / (SCREEN_WIDTH - 40));
    setCarouselIndex(index);
  };

  return (
    <View style={styles.container}>
      {/* Custom Header matching mockup */}
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backButton} hitSlop={12}>
          <Ionicons name="arrow-back" size={24} color={vacColors.text} />
        </Pressable>
        
        <View style={styles.headerTitleRow}>
          <View style={styles.headerTextContainer}>
            <Text style={styles.headerTitle}>Vacinação</Text>
            <Text style={styles.headerSubtitle}>
              Calendário, vacinas e orientações de enfermagem
            </Text>
          </View>

          {/* Syringe Shield Illustration */}
          <View style={styles.illustrationContainer}>
            <Ionicons name="star" size={10} color={vacColors.primary} style={[styles.sparkle, { top: -2, left: 10 }]} />
            <Ionicons name="star" size={8} color={vacColors.primary} style={[styles.sparkle, { top: 22, right: -4 }]} />
            <View style={styles.shieldGlow}>
              <Ionicons name="shield-checkmark" size={36} color={vacColors.primary} />
            </View>
          </View>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Notice Info Card */}
        <View style={styles.noticeCard}>
          <Ionicons name="information-circle" size={20} color={vacColors.primary} />
          <Text style={styles.noticeText}>
            Dados compatíveis com o Programa Nacional de Imunização (PNI) do Ministério da Saúde.
          </Text>
        </View>

        {/* Search Input and Filter Icon */}
        <View style={styles.searchRow}>
          <View style={styles.searchContainer}>
            <Ionicons name="search" size={20} color={vacColors.textMuted} style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Buscar vacina, idade, doença ou situação…"
              placeholderTextColor={vacColors.textMuted}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
          <Pressable style={styles.filterIconButton}>
            <Ionicons name="funnel-outline" size={20} color={vacColors.text} />
          </Pressable>
        </View>

        {/* Horizontal Chips Filters */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsScroll}
        >
          {filterChips.map(chip => {
            const isActive = activeChips.includes(chip.id);
            return (
              <Pressable
                key={chip.id}
                onPress={() => toggleChip(chip.id)}
                style={[
                  styles.chip,
                  isActive && styles.chipActive
                ]}
              >
                <Text style={[styles.chipText, isActive && styles.chipTextActive]}>
                  {chip.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Section: Calendário por idade */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Calendário por idade</Text>
          <Pressable onPress={() => navigation.navigate('VaccinationAgeCalendar')}>
            <Text style={styles.sectionLink}>Ver todos</Text>
          </Pressable>
        </View>

        {/* Horizontal Carrossel */}
        <View>
          <FlatList
            data={ageGroupsList}
            renderItem={renderAgeCard}
            keyExtractor={item => item.key}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.carouselContainer}
            snapToInterval={CAROUSEL_CARD_WIDTH + 12}
            decelerationRate="fast"
            onScroll={handleScroll}
            scrollEventThrottle={16}
          />

          {/* Dots Indicator */}
          <View style={styles.dotsRow}>
            {[0, 1, 2, 3, 4].map(i => (
              <View
                key={i}
                style={[
                  styles.dot,
                  carouselIndex === i && styles.dotActive
                ]}
              />
            ))}
          </View>
        </View>

        {/* Section: Vacinas em destaque */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            {searchQuery || activeChips.length > 0 ? 'Resultado da busca' : 'Vacinas em destaque'}
          </Text>
          <Pressable onPress={() => navigation.navigate('VaccinationAllVaccines')}>
            <Text style={styles.sectionLink}>Ver todas</Text>
          </Pressable>
        </View>

        {/* Vaccines Vertical List */}
        <View style={styles.vaccinesList}>
          {featuredVaccines.length > 0 ? (
            featuredVaccines.map(itemData => renderVaccineCard(itemData))
          ) : (
            <View style={styles.emptyState}>
              <Ionicons name="search-outline" size={32} color={vacColors.textMuted} />
              <Text style={styles.emptyStateText}>Nenhuma vacina encontrada com os filtros selecionados.</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: vacColors.background
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 16
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'flex-start',
    justifyContent: 'center',
    marginBottom: 8
  },
  headerTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  headerTextContainer: {
    flex: 1,
    paddingRight: 16
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: vacColors.text
  },
  headerSubtitle: {
    fontSize: 13,
    fontWeight: '500',
    color: vacColors.textSecondary,
    marginTop: 4,
    lineHeight: 18
  },
  illustrationContainer: {
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative'
  },
  shieldGlow: {
    backgroundColor: vacColors.primaryTranslucent,
    borderRadius: 30,
    width: 54,
    height: 54,
    alignItems: 'center',
    justifyContent: 'center'
  },
  sparkle: {
    position: 'absolute'
  },
  scrollContent: {
    paddingBottom: 40
  },
  noticeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: vacColors.primaryTranslucent,
    borderWidth: 1,
    borderColor: 'rgba(34, 197, 94, 0.2)',
    borderRadius: 16,
    padding: 12,
    marginHorizontal: 20,
    marginBottom: 20,
    gap: 10
  },
  noticeText: {
    flex: 1,
    fontSize: 12,
    fontWeight: '600',
    color: vacColors.textSecondary,
    lineHeight: 16
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 16
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: vacColors.card,
    borderWidth: 1,
    borderColor: vacColors.border,
    borderRadius: 16,
    paddingHorizontal: 12,
    height: 48
  },
  searchIcon: {
    marginRight: 8
  },
  searchInput: {
    flex: 1,
    color: vacColors.text,
    fontSize: 14,
    fontWeight: '500'
  },
  filterIconButton: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: vacColors.card,
    borderWidth: 1,
    borderColor: vacColors.border,
    alignItems: 'center',
    justifyContent: 'center'
  },
  chipsScroll: {
    paddingLeft: 20,
    paddingRight: 8,
    gap: 8,
    marginBottom: 24
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: vacColors.card,
    borderWidth: 1,
    borderColor: vacColors.border
  },
  chipActive: {
    backgroundColor: vacColors.primary,
    borderColor: vacColors.primary
  },
  chipText: {
    fontSize: 13,
    fontWeight: '700',
    color: vacColors.textSecondary
  },
  chipTextActive: {
    color: '#FFFFFF'
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 14
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: vacColors.text
  },
  sectionLink: {
    fontSize: 13,
    fontWeight: '700',
    color: vacColors.primary
  },
  carouselContainer: {
    paddingLeft: 20,
    paddingRight: 8,
    gap: 12,
    paddingBottom: 10
  },
  ageCard: {
    width: CAROUSEL_CARD_WIDTH,
    backgroundColor: vacColors.card,
    borderWidth: 1,
    borderColor: vacColors.border,
    borderRadius: 20,
    padding: 12,
    alignItems: 'center',
    justifyContent: 'center'
  },
  ageIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: vacColors.primaryTranslucent,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8
  },
  ageCardTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: vacColors.text,
    textAlign: 'center'
  },
  ageCardSubtitle: {
    fontSize: 11,
    fontWeight: '500',
    color: vacColors.textMuted,
    marginTop: 2
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    marginTop: 8,
    marginBottom: 24
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: vacColors.border
  },
  dotActive: {
    backgroundColor: vacColors.primary,
    width: 14
  },
  vaccinesList: {
    paddingHorizontal: 20,
    gap: 10
  },
  vaccineCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: vacColors.card,
    borderWidth: 1,
    borderColor: vacColors.border,
    borderRadius: 20,
    padding: 12
  },
  cardPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.99 }]
  },
  vaccineIconBox: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: vacColors.primaryTranslucent,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12
  },
  vaccineInfo: {
    flex: 1,
    marginRight: 8
  },
  vaccineTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: vacColors.text
  },
  vaccineSubtitle: {
    fontSize: 12,
    fontWeight: '500',
    color: vacColors.textMuted,
    marginTop: 2
  },
  vaccineRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6
  },
  tag: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4
  },
  tagText: {
    fontSize: 10,
    fontWeight: '800',
    textTransform: 'uppercase'
  },
  chevron: {
    marginLeft: 2
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
    gap: 12
  },
  emptyStateText: {
    fontSize: 13,
    fontWeight: '600',
    color: vacColors.textMuted,
    textAlign: 'center',
    paddingHorizontal: 30
  }
});
