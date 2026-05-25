import React, { useState, useEffect, useMemo } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Pressable,
  SectionList,
  ActivityIndicator
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { getItemsByCategory } from '../services/contentService';
import { ClinicalItem } from '../types/content';
import { VaccinationItem } from '../types/vaccination';
import { parseVaccinationItem } from '../components/vaccination/VaccinationCategoryContent';
import { useAppTheme, AppThemeColors } from '../theme';

// Premium theme styling tokens fallback
const staticVacColors = {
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

type SectionData = {
  title: string;
  data: { item: ClinicalItem; parsed: VaccinationItem }[];
};

export function VaccinationAllVaccinesScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { colors, isDark } = useAppTheme();

  const vacColors = useMemo(() => ({
    background: colors.background,
    card: colors.card,
    cardElevated: colors.elevated,
    border: colors.border,
    text: colors.text,
    textSecondary: colors.textSecondary,
    textMuted: colors.muted,
    primary: colors.teal ?? colors.primary,
    primaryTranslucent: isDark ? 'rgba(20, 184, 166, 0.12)' : 'rgba(20, 184, 166, 0.08)',
    info: colors.primary,
    warning: colors.warning,
    danger: colors.danger,
    purple: isDark ? '#A855F7' : '#7C3AED'
  }), [colors, isDark]);

  const styles = useMemo(() => getStyles(colors, isDark, vacColors), [colors, isDark, vacColors]);

  const [searchQuery, setSearchQuery] = useState('');
  const [rawItems, setRawItems] = useState<ClinicalItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const items = await getItemsByCategory('vacinacao');
        setRawItems(items);
      } catch (e) {
        console.error('Error loading vaccination items:', e);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  // Parse items
  const parsedVaccines = useMemo(() => {
    return rawItems
      .map(item => ({ item, parsed: parseVaccinationItem(item) }))
      .filter(x => x.parsed !== null && x.parsed.category === 'vacina') as { item: ClinicalItem; parsed: VaccinationItem }[];
  }, [rawItems]);

  // Filter and Group alphabetically
  const sections = useMemo(() => {
    const normalizedQuery = searchQuery.toLowerCase().trim();

    // Filter
    const filtered = parsedVaccines.filter(({ parsed }) => {
      return (
        normalizedQuery === '' ||
        parsed.title.toLowerCase().includes(normalizedQuery) ||
        (parsed.subtitle ?? '').toLowerCase().includes(normalizedQuery) ||
        parsed.summary.toLowerCase().includes(normalizedQuery) ||
        parsed.tags.some(t => t.toLowerCase().includes(normalizedQuery))
      );
    });

    // Sort alphabetically
    filtered.sort((a, b) => a.parsed.title.localeCompare(b.parsed.title, 'pt-BR'));

    // Group
    const groups: Record<string, { item: ClinicalItem; parsed: VaccinationItem }[]> = {};
    filtered.forEach(vaccine => {
      const firstLetter = vaccine.parsed.title.charAt(0).toUpperCase();
      if (!groups[firstLetter]) {
        groups[firstLetter] = [];
      }
      groups[firstLetter].push(vaccine);
    });

    // Map to SectionList structure
    const sectionList: SectionData[] = Object.keys(groups)
      .sort()
      .map(letter => ({
        title: letter,
        data: groups[letter]
      }));

    return sectionList;
  }, [parsedVaccines, searchQuery]);

  const handleOpenItem = (itemId: string) => {
    navigation.navigate('ItemDetail', { itemId });
  };

  const renderSectionHeader = ({ section: { title } }: { section: SectionData }) => (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionHeaderText}>{title}</Text>
    </View>
  );

  const renderItem = ({ item: { item, parsed } }: { item: { item: ClinicalItem; parsed: VaccinationItem } }) => (
    <Pressable
      onPress={() => handleOpenItem(item.id)}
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

      <Ionicons name="chevron-forward" size={18} color={vacColors.textMuted} />
    </Pressable>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backButton} hitSlop={12}>
          <Ionicons name="arrow-back" size={24} color={vacColors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Todas as vacinas</Text>
      </View>

      {/* Search Input and Filter Icon */}
      <View style={styles.searchRow}>
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color={vacColors.textMuted} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar vacina…"
            placeholderTextColor={vacColors.textMuted}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        <Pressable style={styles.filterIconButton}>
          <Ionicons name="funnel-outline" size={20} color={vacColors.text} />
        </Pressable>
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={vacColors.primary} />
        </View>
      ) : (
        <SectionList
          sections={sections}
          keyExtractor={item => item.item.id}
          renderItem={renderItem}
          renderSectionHeader={renderSectionHeader}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Ionicons name="search-outline" size={32} color={vacColors.textMuted} />
              <Text style={styles.emptyStateText}>Nenhuma vacina encontrada.</Text>
            </View>
          }
        />
      )}
    </View>
  );
}

const getStyles = (colors: AppThemeColors, isDark: boolean, vacColors: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: vacColors.background
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'flex-start',
    justifyContent: 'center'
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: vacColors.text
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 40
  },
  sectionHeader: {
    backgroundColor: vacColors.background,
    paddingVertical: 12,
    marginTop: 8
  },
  sectionHeaderText: {
    fontSize: 16,
    fontWeight: '900',
    color: vacColors.textMuted
  },
  vaccineCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: vacColors.card,
    borderWidth: 1,
    borderColor: vacColors.border,
    borderRadius: 20,
    padding: 12,
    marginBottom: 10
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
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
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
