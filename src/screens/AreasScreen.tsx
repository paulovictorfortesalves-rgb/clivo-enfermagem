import { useCallback, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import {
  CompositeNavigationProp,
  useFocusEffect,
  useNavigation
} from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { EmptyState } from '../components/EmptyState';
import { QuickAction } from '../components/QuickAction';
import { ScreenContainer } from '../components/ScreenContainer';
import { categorySummaries } from '../data/catalog';
import { getCategories } from '../services/contentService';
import { sharedStyles, spacing, typography, useAppTheme } from '../theme';
import { RootStackParamList, RootTabParamList } from '../navigation/types';
import { Category } from '../types/content';

type AreasNavigation = CompositeNavigationProp<
  BottomTabNavigationProp<RootTabParamList, 'Áreas'>,
  NativeStackNavigationProp<RootStackParamList>
>;

export function AreasScreen() {
  const navigation = useNavigation<AreasNavigation>();
  const { colors } = useAppTheme();
  const [categories, setCategories] = useState<Category[]>([]);

  const loadAreas = useCallback(async () => {
    setCategories(await getCategories());
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadAreas();
    }, [loadAreas])
  );

  function openCategory(category: Category) {
    navigation.navigate('Category', {
      categoryId: category.id
    });
  }

  return (
    <ScreenContainer scroll>
      <Text style={[sharedStyles.screenTitle, { color: colors.text }]}>Áreas</Text>
      <Text style={[sharedStyles.screenSubtitle, styles.subtitle, { color: colors.textSecondary }]}>
        Navegue pelos principais recursos do app.
      </Text>

      {categories.length > 0 ? (
        <View style={styles.grid}>
          {categories.map((category) => (
            <QuickAction
              accentColor={category.color}
              description={categorySummaries[category.id] ?? 'Consulta prática offline.'}
              key={category.id}
              label={category.icon}
              onPress={() => openCategory(category)}
              title={category.name}
              categoryId={category.id}
            />
          ))}
        </View>
      ) : (
        <EmptyState
          message="A estrutura principal será carregada do banco SQLite local ao iniciar o app."
          title="Nenhuma área cadastrada"
        />
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: spacing.lg
  },
  subtitle: {
    ...typography.body,
    marginTop: spacing.xs
  }
});
