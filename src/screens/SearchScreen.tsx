import { useCallback, useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  RouteProp,
  useFocusEffect,
  useNavigation,
  useRoute
} from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { EmptyState } from '../components/EmptyState';
import { ItemCard } from '../components/ItemCard';
import { ScreenContainer } from '../components/ScreenContainer';
import { SearchBar } from '../components/SearchBar';
import { SectionHeader } from '../components/SectionHeader';
import {
  getCategories,
  getFavoriteIds,
  getItemsByCategory,
  getRecentItems,
  getRecentSearches,
  registerRecentSearch,
  searchItems,
  toggleFavorite
} from '../services/contentService';
import { RootStackParamList, RootTabParamList } from '../navigation/types';
import { sharedStyles, spacing, typography, useAppTheme, type AppThemeColors } from '../theme';
import { Category, ClinicalItem, RecentSearch } from '../types/content';

type SearchRoute = RouteProp<RootTabParamList, 'Buscar'>;
type SearchNavigation = NativeStackNavigationProp<RootStackParamList>;

export function SearchScreen() {
  const route = useRoute<SearchRoute>();
  const navigation = useNavigation<SearchNavigation>();
  const { colors, isDark } = useAppTheme();
  const styles = useMemo(() => getStyles(colors, isDark), [colors, isDark]);
  const [query, setQuery] = useState(route.params?.initialQuery ?? '');
  const [debouncedQuery, setDebouncedQuery] = useState(
    route.params?.initialQuery ?? ''
  );
  const [categoryId, setCategoryId] = useState<string | undefined>(
    route.params?.categoryId
  );
  const [categoryTitle, setCategoryTitle] = useState<string | undefined>(
    route.params?.title
  );
  const [categories, setCategories] = useState<Category[]>([]);
  const [results, setResults] = useState<ClinicalItem[]>([]);
  const [recentItems, setRecentItems] = useState<ClinicalItem[]>([]);
  const [recentSearches, setRecentSearches] = useState<RecentSearch[]>([]);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [searching, setSearching] = useState(false);

  const loadRecentContext = useCallback(async () => {
    const [categoryRows, favoriteRows, recentSearchRows, recentItemRows] =
      await Promise.all([
        getCategories(),
        getFavoriteIds(),
        getRecentSearches(),
        getRecentItems()
      ]);

    setCategories(categoryRows);
    setFavoriteIds(favoriteRows);
    setRecentSearches(recentSearchRows);
    setRecentItems(recentItemRows);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadRecentContext();
    }, [loadRecentContext])
  );

  useEffect(() => {
    const initialQuery = route.params?.initialQuery ?? '';

    setQuery(initialQuery);
    setDebouncedQuery(initialQuery);
    setCategoryId(route.params?.categoryId);
    setCategoryTitle(route.params?.title);

    if (initialQuery.trim()) {
      registerRecentSearch(initialQuery).then(loadRecentContext);
    }
  }, [
    loadRecentContext,
    route.params?.categoryId,
    route.params?.initialQuery,
    route.params?.title
  ]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedQuery(query);
    }, 220);

    return () => clearTimeout(timeout);
  }, [query]);

  useEffect(() => {
    let active = true;

    async function loadResults() {
      const term = debouncedQuery.trim();

      if (!term && !categoryId) {
        setResults([]);
        setSearching(false);
        return;
      }

      setSearching(true);

      const itemRows = categoryId
        ? await getItemsByCategory(categoryId)
        : await searchItems(term);

      if (active) {
        setResults(itemRows);
        setSearching(false);
      }
    }

    loadResults();

    return () => {
      active = false;
    };
  }, [categoryId, debouncedQuery]);

  async function handleSubmitSearch() {
    const term = query.trim();

    if (!term) {
      return;
    }

    setCategoryId(undefined);
    setCategoryTitle(undefined);
    setDebouncedQuery(term);
    await registerRecentSearch(term);
    await loadRecentContext();
  }

  async function handleToggleFavorite(itemId: string) {
    await toggleFavorite(itemId);
    setFavoriteIds(await getFavoriteIds());
  }

  async function selectRecentSearch(search: RecentSearch) {
    setCategoryId(undefined);
    setCategoryTitle(undefined);
    setQuery(search.query);
    setDebouncedQuery(search.query);
    await registerRecentSearch(search.query);
    await loadRecentContext();
  }

  function handleQueryChange(text: string) {
    setQuery(text);
    setCategoryId(undefined);
    setCategoryTitle(undefined);
  }

  function selectCategory(category: Category) {
    setQuery('');
    setDebouncedQuery('');
    setCategoryId(category.id);
    setCategoryTitle(category.name);
  }

  function openItem(itemId: string) {
    navigation.navigate('ItemDetail', { itemId });
  }

  const hasActiveSearch = Boolean(categoryId || debouncedQuery.trim());

  return (
    <ScreenContainer scroll>
      <Text style={[sharedStyles.screenTitle, { color: colors.text }]}>Buscar</Text>
      <Text style={[sharedStyles.screenSubtitle, styles.subtitle, { color: colors.textSecondary }]}>
        Pesquise em evoluções, admissões, calculadoras, medicamentos, protocolos e escalas offline.
      </Text>

      <SearchBar
        onChangeText={handleQueryChange}
        onSubmitEditing={handleSubmitSearch}
        placeholder="Buscar evolução, admissão, calculadora, protocolo..."
        value={query}
      />

      <View style={styles.chipRow}>
        {categories.map((category) => {
          const active = category.id === categoryId;

          return (
            <Pressable
              key={category.id}
              onPress={() => selectCategory(category)}
              style={[
                styles.chip,
                { backgroundColor: colors.card, borderColor: colors.border },
                active && { backgroundColor: colors.primarySoft, borderColor: colors.primary }
              ]}
            >
              <Text style={[styles.chipText, { color: active ? colors.primary : colors.textSecondary }]}>
                {category.name}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {hasActiveSearch ? (
        <SearchResults
          favoriteIds={favoriteIds}
          label={
            categoryTitle
              ? categoryTitle
              : `Resultados para "${debouncedQuery.trim()}"`
          }
          onOpenItem={openItem}
          onToggleFavorite={handleToggleFavorite}
          results={results}
          searching={searching}
        />
      ) : (
        <SearchStartState />
      )}
    </ScreenContainer>
  );
}

type ResultGroup = {
  categoryId: string;
  categoryName: string;
  categoryColor: string;
  items: ClinicalItem[];
};

function groupResultsByCategory(items: ClinicalItem[], defaultTeal: string): ResultGroup[] {
  const groups = new Map<string, ResultGroup>();

  items.forEach((item) => {
    const categoryId = item.category_id;
    const currentGroup = groups.get(categoryId);

    if (currentGroup) {
      currentGroup.items.push(item);
      return;
    }

    groups.set(categoryId, {
      categoryColor: item.category_color ?? defaultTeal,
      categoryId,
      categoryName: item.category_name ?? item.category_id,
      items: [item]
    });
  });

  return Array.from(groups.values());
}

type SearchResultsProps = {
  favoriteIds: string[];
  label: string;
  onOpenItem: (itemId: string) => void;
  onToggleFavorite: (itemId: string) => void;
  results: ClinicalItem[];
  searching: boolean;
};

function SearchResults({
  favoriteIds,
  label,
  onOpenItem,
  onToggleFavorite,
  results,
  searching
}: SearchResultsProps) {
  const { colors, isDark } = useAppTheme();
  const styles = useMemo(() => getStyles(colors, isDark), [colors, isDark]);
  const groupedResults = useMemo(() => groupResultsByCategory(results, colors.teal), [results, colors.teal]);

  return (
    <View>
      <Text style={[styles.resultLabel, { color: colors.text }]}>{label}</Text>

      {searching ? (
        <Text style={[styles.loadingText, { color: colors.textSecondary }]}>Buscando...</Text>
      ) : groupedResults.length > 0 ? (
        groupedResults.map((group) => (
          <View key={group.categoryId} style={styles.group}>
            <View style={styles.groupHeader}>
              <View style={styles.groupTitleRow}>
                <View
                  style={[
                    styles.categoryDot,
                    { backgroundColor: group.categoryColor }
                  ]}
                />
              <Text style={[styles.groupTitle, { color: colors.text }]}>{group.categoryName}</Text>
            </View>
              <Text style={[styles.groupCount, { color: colors.textSecondary }]}>
                {group.items.length} {group.items.length === 1 ? 'item' : 'itens'}
              </Text>
            </View>

            {group.items.map((item) => (
              <ItemCard
                favorite={favoriteIds.includes(item.id)}
                item={item}
                key={item.id}
                onPress={onOpenItem}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </View>
        ))
      ) : (
        <EmptyState
          message="Tente outro termo, confira a grafia ou abra uma área."
          title="Nenhum resultado encontrado"
        />
      )}
    </View>
  );
}

function SearchStartState() {
  const { colors, isDark } = useAppTheme();
  const styles = useMemo(() => getStyles(colors, isDark), [colors, isDark]);

  return (
    <View style={styles.startStateContainer}>
      <Text style={[styles.startStateTitle, { color: colors.text }]}>Pronto para buscar</Text>
      <Text style={[styles.startStateMessage, { color: colors.textSecondary }]}>
        Digite um termo acima ou selecione uma categoria para começar a explorar os conteúdos.
      </Text>
    </View>
  );
}

function getStyles(colors: AppThemeColors, isDark: boolean) {
  return StyleSheet.create({
    chip: {
      backgroundColor: colors.card,
      borderColor: colors.border,
      borderRadius: 16,
      borderWidth: 1,
      paddingHorizontal: 12,
      paddingVertical: 9
    },
    chipActive: {
      backgroundColor: colors.primarySoft,
      borderColor: colors.primary
    },
    chipRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
      marginTop: spacing.md
    },
    chipText: {
      ...typography.caption,
      color: colors.textSecondary,
      fontSize: 13
    },
    chipTextActive: {
      color: colors.primary
    },
    loadingText: {
      ...typography.body,
      color: colors.textSecondary,
      marginBottom: spacing.md
    },
    recentSearchChip: {
      backgroundColor: colors.card,
      borderColor: colors.border,
      borderRadius: 16,
      borderWidth: 1,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm
    },
    recentSearchRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: spacing.sm
    },
    recentSearchText: {
      ...typography.caption,
      color: colors.text
    },
    resultLabel: {
      ...typography.cardTitle,
      color: colors.text,
      marginBottom: spacing.md,
      marginTop: spacing.lg
    },
    categoryDot: {
      borderRadius: 4,
      height: 8,
      width: 8
    },
    group: {
      marginBottom: spacing.lg
    },
    groupCount: {
      ...typography.caption,
      color: colors.textSecondary
    },
    groupHeader: {
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: spacing.sm
    },
    groupTitle: {
      ...typography.sectionTitle,
      color: colors.text,
      fontSize: 18
    },
    groupTitleRow: {
      alignItems: 'center',
      flexDirection: 'row',
      gap: spacing.xs
    },
    startStateContainer: {
      alignItems: 'center',
      flex: 1,
      justifyContent: 'center',
      marginTop: spacing.xl * 2,
      paddingHorizontal: spacing.xl
    },
    startStateMessage: {
      ...typography.body,
      color: colors.textSecondary,
      marginTop: spacing.sm,
      textAlign: 'center'
    },
    startStateTitle: {
      ...typography.sectionTitle,
      color: colors.text,
      fontSize: 20,
      textAlign: 'center'
    },
    subtitle: {
      color: colors.textSecondary,
      marginBottom: spacing.lg,
      marginTop: 6
    }
  });
}
