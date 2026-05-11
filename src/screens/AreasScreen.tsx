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
import { IconThumbnail } from '../components/IconThumbnail';
import { QuickAction } from '../components/QuickAction';
import { ScreenContainer } from '../components/ScreenContainer';
import { SectionHeader } from '../components/SectionHeader';
import { categorySummaries } from '../data/catalog';
import { getCategories } from '../services/contentService';
import { getAppImageIcon, getCategoryImageIcon } from '../services/iconService';
import { colors, sharedStyles, spacing, typography } from '../theme';
import { RootStackParamList, RootTabParamList } from '../navigation/types';
import { Category } from '../types/content';

type AreasNavigation = CompositeNavigationProp<
  BottomTabNavigationProp<RootTabParamList, 'Áreas'>,
  NativeStackNavigationProp<RootStackParamList>
>;

export function AreasScreen() {
  const navigation = useNavigation<AreasNavigation>();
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
      <View style={[sharedStyles.cardElevated, styles.hero]}>
        <IconThumbnail
          accentColor={colors.primaryMuted}
          iconSource={getAppImageIcon('areas')}
          label="AR"
          size="lg"
        />
        <View style={styles.heroCopy}>
          <Text style={sharedStyles.screenTitle}>Áreas</Text>
          <Text style={styles.subtitle}>
            Conteúdos separados por prática de enfermagem para consulta direta no plantão.
          </Text>
        </View>
      </View>

      <SectionHeader
        caption="Escolha a área e encontre registros, cálculos e condutas com menos passos."
        title="Estrutura principal"
      />

      {categories.length > 0 ? (
        <View style={styles.grid}>
          {categories.map((category) => (
            <QuickAction
              accentColor={category.color}
              description={categorySummaries[category.id] ?? 'Consulta prática offline.'}
              iconSource={getCategoryImageIcon(category.id)}
              key={category.id}
              label={category.icon}
              onPress={() => openCategory(category)}
              title={category.name}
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
    gap: 12
  },
  hero: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.lg
  },
  heroCopy: {
    flex: 1
  },
  subtitle: {
    ...typography.body,
    color: colors.muted,
    marginTop: spacing.xs
  }
});
