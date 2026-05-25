import { useCallback, useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { ItemCard } from '../components/ItemCard';
import { ScreenContainer } from '../components/ScreenContainer';
import { getFavoriteItems, toggleFavorite } from '../services/contentService';
import {
  sharedStyles,
  spacing,
  typography,
  useAppTheme,
  type AppThemeColors
} from '../theme';
import { RootStackParamList } from '../navigation/types';
import { ClinicalItem } from '../types/content';

type FavoritesNavigation = NativeStackNavigationProp<RootStackParamList>;
type FavoriteGroup = {
  categoryId: string;
  categoryName: string;
  categoryColor: string;
  items: ClinicalItem[];
};

export function FavoritesScreen() {
  const navigation = useNavigation<FavoritesNavigation>();
  const { colors } = useAppTheme();
  const [items, setItems] = useState<ClinicalItem[]>([]);
  const groupedItems = useMemo(() => groupFavoritesByCategory(items, colors.teal), [items, colors.teal]);
  const styles = getStyles(colors);

  const loadFavorites = useCallback(async () => {
    setItems(await getFavoriteItems());
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadFavorites();
    }, [loadFavorites])
  );

  async function handleToggleFavorite(itemId: string) {
    await toggleFavorite(itemId);
    await loadFavorites();
  }

  function openItem(itemId: string) {
    navigation.navigate('ItemDetail', { itemId });
  }

  function openSearch() {
    navigation.navigate('MainTabs', {
      screen: 'Buscar'
    });
  }

  return (
    <ScreenContainer scroll>
      <Text style={[sharedStyles.screenTitle, { color: colors.text }]}>Favoritos</Text>
      <Text style={[sharedStyles.screenSubtitle, styles.subtitle, { color: colors.textSecondary }]}>
        Sua seleção local para consulta rápida no plantão.
      </Text>

      {items.length > 0 ? (
        groupedItems.map((group) => (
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
                favorite
                favoriteActionLabel="Remover"
                item={item}
                key={item.id}
                onPress={openItem}
                onToggleFavorite={handleToggleFavorite}
              />
            ))}
          </View>
        ))
      ) : (
        <View
          style={[
            sharedStyles.cardElevated,
            styles.emptyCard,
            { backgroundColor: colors.card, borderColor: colors.border }
          ]}
        >
          <Text style={[styles.emptyTitle, { color: colors.text }]}>Nenhum favorito salvo</Text>
          <Text style={[styles.emptyMessage, { color: colors.textSecondary }]}>
            Salve evoluções, calculadoras, escalas e protocolos para montar seu acesso
            rápido de plantão.
          </Text>
          <Pressable onPress={openSearch} style={styles.emptyButton}>
            <Text style={sharedStyles.primaryButtonText}>Buscar conteúdos</Text>
          </Pressable>
        </View>
      )}
    </ScreenContainer>
  );
}

function groupFavoritesByCategory(items: ClinicalItem[], defaultColor: string): FavoriteGroup[] {
  const groups = new Map<string, FavoriteGroup>();

  items.forEach((item) => {
    const categoryId = item.category_id;
    const currentGroup = groups.get(categoryId);

    if (currentGroup) {
      currentGroup.items.push(item);
      return;
    }

    groups.set(categoryId, {
      categoryColor: item.category_color ?? defaultColor,
      categoryId,
      categoryName: item.category_name ?? item.category_id,
      items: [item]
    });
  });

  return Array.from(groups.values());
}

const getStyles = (colors: AppThemeColors) => StyleSheet.create({
  categoryDot: {
    borderRadius: 4,
    height: 8,
    width: 8
  },
  emptyButton: {
    ...sharedStyles.primaryButton,
    backgroundColor: colors.primary,
    borderColor: colors.primary,
    alignSelf: 'flex-start',
    marginTop: spacing.lg
  },
  emptyCard: {
    marginTop: spacing.md
  },
  emptyMessage: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: spacing.xs
  },
  emptyTitle: {
    ...typography.sectionTitle,
    color: colors.text,
    fontSize: 20
  },
  group: {
    marginTop: spacing.lg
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
  subtitle: {
    color: colors.textSecondary,
    marginTop: 6
  },
  title: {
    ...typography.screenTitle,
    color: colors.text,
    marginTop: spacing.sm
  }
});

