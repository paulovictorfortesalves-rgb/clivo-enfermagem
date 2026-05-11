import { useCallback, useEffect, useState } from 'react';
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
import { colors, radius, sharedStyles, spacing, typography } from '../theme';
import { Category, ClinicalItem, RecentSearch } from '../types/content';

type SearchRoute = RouteProp<RootTabParamList, 'Buscar'>;
type SearchNavigation = NativeStackNavigationProp<RootStackParamList>;

export function SearchScreen() {
  const route = useRoute<SearchRoute>();
  const navigation = useNavigation<SearchNavigation>();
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
      <Text style={sharedStyles.screenTitle}>Buscar</Text>
      <Text style={[sharedStyles.screenSubtitle, styles.subtitle]}>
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
              style={[styles.chip, active && styles.chipActive]}
            >
              <Text style={[styles.chipText, active && styles.chipTextActive]}>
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
        <SearchStartState
          favoriteIds={favoriteIds}
          onOpenItem={openItem}
          onSelectRecentSearch={selectRecentSearch}
          onToggleFavorite={handleToggleFavorite}
          recentItems={recentItems}
          recentSearches={recentSearches}
        />
      )}
    </ScreenContainer>
  );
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
  return (
    <View>
      <Text style={styles.resultLabel}>{label}</Text>

      {searching ? (
        <Text style={styles.loadingText}>Buscando...</Text>
      ) : results.length > 0 ? (
        results.map((item) => (
          <ItemCard
            favorite={favoriteIds.includes(item.id)}
            item={item}
            key={item.id}
            onPress={onOpenItem}
            onToggleFavorite={onToggleFavorite}
          />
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

type SearchStartStateProps = {
  favoriteIds: string[];
  onOpenItem: (itemId: string) => void;
  onSelectRecentSearch: (search: RecentSearch) => void;
  onToggleFavorite: (itemId: string) => void;
  recentItems: ClinicalItem[];
  recentSearches: RecentSearch[];
};

function SearchStartState({
  favoriteIds,
  onOpenItem,
  onSelectRecentSearch,
  onToggleFavorite,
  recentItems,
  recentSearches
}: SearchStartStateProps) {
  return (
    <View>
      <SectionHeader
        caption="Toque para repetir uma consulta."
        title="Buscas recentes"
      />

      {recentSearches.length > 0 ? (
        <View style={styles.recentSearchRow}>
          {recentSearches.map((search) => (
            <Pressable
              key={search.id}
              onPress={() => onSelectRecentSearch(search)}
              style={styles.recentSearchChip}
            >
              <Text style={styles.recentSearchText}>{search.query}</Text>
            </Pressable>
          ))}
        </View>
      ) : (
        <EmptyState
          message="As buscas enviadas aparecerão aqui para acesso rápido."
          title="Nenhuma busca recente"
        />
      )}

      <SectionHeader
        caption="Conteúdos abertos recentemente."
        title="Itens recentes acessados"
      />

      {recentItems.length > 0 ? (
        recentItems.map((item) => (
          <ItemCard
            favorite={favoriteIds.includes(item.id)}
            item={item}
            key={item.id}
            onPress={onOpenItem}
            onToggleFavorite={onToggleFavorite}
          />
        ))
      ) : (
        <EmptyState
          message="Ao abrir um resultado, ele ficará salvo nesta lista."
          title="Nenhum item recente"
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.sm,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 9
  },
  chipActive: {
    backgroundColor: colors.primary,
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
    color: colors.text,
    fontSize: 13
  },
  chipTextActive: {
    color: colors.background
  },
  loadingText: {
    ...typography.body,
    color: colors.muted,
    marginBottom: spacing.md
  },
  recentSearchChip: {
    backgroundColor: colors.subtle,
    borderColor: colors.borderStrong,
    borderRadius: radius.sm,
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
  subtitle: {
    color: colors.muted,
    marginBottom: spacing.lg,
    marginTop: 6
  }
});
