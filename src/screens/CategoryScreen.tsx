import { useCallback, useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import {
  RouteProp,
  useFocusEffect,
  useNavigation,
  useRoute
} from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { EmptyState } from '../components/EmptyState';
import { AdmissoesCategoryContent } from '../components/admissoes/AdmissoesCategoryContent';
import { AnotacoesCategoryContent } from '../components/anotacoes/AnotacoesCategoryContent';
import { AltasCategoryContent } from '../components/altas/AltasCategoryContent';
import { MedicationsCategoryContent } from '../components/medications/MedicationsCategoryContent';
import { VaccinationCategoryContent } from '../components/vaccination/VaccinationCategoryContent';
import { VaccinationHomeScreen } from './VaccinationHomeScreen';
import { ExamsHomeScreen } from './ExamsHomeScreen';
import { DiagnosisHomeScreen } from './DiagnosisHomeScreen';
import { IconThumbnail } from '../components/IconThumbnail';
import { ItemCard } from '../components/ItemCard';
import { ScreenContainer } from '../components/ScreenContainer';
import { SearchBar } from '../components/SearchBar';
import { allCalculators, type CalculatorDefinition } from '../calculators/registry';
import { calculadorasGrupos, type CalculadoraGrupo } from '../data/calculadorasGrupos';
import { categorySummaries } from '../data/catalog';
import { escalasGrupos, type EscalaGrupo } from '../data/escalasGrupos';
import {
  getCategoryById,
  getFavoriteIds,
  getItemsByCategory,
  searchItemsByCategory,
  toggleFavorite
} from '../services/contentService';
import { getCategoryIcon } from '../services/iconService';
import { areaIcons } from '../assets/icons/areas/areaIcons';
import {
  radius,
  sharedStyles,
  spacing,
  typography,
  useAppTheme,
  type AppThemeColors
} from '../theme';
import { RootStackParamList } from '../navigation/types';
import { Category, ClinicalItem } from '../types/content';

type CategoryRoute = RouteProp<RootStackParamList, 'Category'>;
type CategoryNavigation = NativeStackNavigationProp<RootStackParamList>;
type CategoryProfile = NonNullable<ClinicalItem['patient_profile']>;

export function CategoryScreen() {
  const route = useRoute<CategoryRoute>();
  const navigation = useNavigation<CategoryNavigation>();
  const { colors } = useAppTheme();
  const styles = getStyles(colors);
  const [category, setCategory] = useState<Category | null>(null);
  const [allCategoryItems, setAllCategoryItems] = useState<ClinicalItem[]>([]);
  const [items, setItems] = useState<ClinicalItem[]>([]);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [activeProfile, setActiveProfile] = useState<CategoryProfile | undefined>();
  const [loading, setLoading] = useState(true);

  const isEscalas = route.params.categoryId === 'escalas';
  const isCalculadoras = route.params.categoryId === 'calculadoras';
  const isAltas = route.params.categoryId === 'altas';
  const isAdmissoes = route.params.categoryId === 'admissoes';
  const isAnotacoes = route.params.categoryId === 'anotacoes';
  const isMedicamentos = route.params.categoryId === 'medicamentos';
  const isVacinacao = route.params.categoryId === 'vacinacao';
  const isExames = route.params.categoryId === 'exames';
  const isDiagnosticos = route.params.categoryId === 'diagnosticos';

  const profiles = useMemo(() => {
    const uniqueProfiles = new Set(
      allCategoryItems
        .map((item) => item.patient_profile)
        .filter((profile): profile is CategoryProfile => Boolean(profile))
    );

    return Array.from(uniqueProfiles);
  }, [allCategoryItems]);

  const groupedScales = useMemo(() => {
    if (!isEscalas) {
      return null;
    }

    const itemsById = new Map(items.map((item) => [item.id, item]));
    const groups: Array<{ grupo: EscalaGrupo; items: ClinicalItem[] }> = [];

    for (const grupo of escalasGrupos) {
      const grupoItems = grupo.scaleIds
        .map((scaleId) => itemsById.get(scaleId))
        .filter((item): item is ClinicalItem => Boolean(item));

      if (grupoItems.length > 0) {
        groups.push({ grupo, items: grupoItems });
      }
    }

    const grouped = new Set(groups.flatMap((g) => g.items.map((i) => i.id)));
    const others = items.filter((item) => !grouped.has(item.id));

    return { groups, others };
  }, [isEscalas, items]);

  const groupedCalculators = useMemo(() => {
    if (!isCalculadoras) return null;
    const normalized = debouncedQuery
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .toLowerCase()
      .trim();

    const filtered = normalized.length === 0
      ? allCalculators
      : allCalculators.filter((calc) => {
          const haystack = [calc.title, calc.subtitle, ...(calc.tags ?? [])]
            .join(' ')
            .normalize('NFD')
            .replace(/[̀-ͯ]/g, '')
            .toLowerCase();
          return haystack.includes(normalized);
        });

    const filteredIds = new Set(filtered.map((c) => c.id));
    const groups: Array<{ grupo: CalculadoraGrupo; items: CalculatorDefinition[] }> = [];

    for (const grupo of calculadorasGrupos) {
      const grupoItems = grupo.calculatorIds
        .map((calcId) => allCalculators.find((c) => c.id === calcId))
        .filter((calc): calc is CalculatorDefinition => Boolean(calc))
        .filter((calc) => filteredIds.has(calc.id));

      if (grupoItems.length > 0) {
        groups.push({ grupo, items: grupoItems });
      }
    }

    return { groups, total: filtered.length };
  }, [isCalculadoras, debouncedQuery]);

  const loadCategoryContext = useCallback(async () => {
    if (route.params.categoryId === 'diagnosticos') {
      setCategory({
        id: 'diagnosticos',
        name: 'Diagnósticos e Condutas',
        icon: 'DC',
        color: '#10B981'
      });
      setAllCategoryItems([]);
      setFavoriteIds(await getFavoriteIds());
      return;
    }

    const [categoryRow, itemRows, ids] = await Promise.all([
      getCategoryById(route.params.categoryId),
      getItemsByCategory(route.params.categoryId),
      getFavoriteIds()
    ]);

    setCategory(categoryRow);
    setAllCategoryItems(itemRows);
    setFavoriteIds(ids);
  }, [route.params.categoryId]);

  useFocusEffect(
    useCallback(() => {
      loadCategoryContext();
    }, [loadCategoryContext])
  );

  useEffect(() => {
    const timeout = setTimeout(() => {
      setQuery(query);
    }, 220);

    return () => clearTimeout(timeout);
  }, [query]);

  useEffect(() => {
    let active = true;

    async function loadItems() {
      if (route.params.categoryId === 'diagnosticos') {
        setItems([]);
        setLoading(false);
        return;
      }
      setLoading(true);
      const itemRows = await searchItemsByCategory(
        route.params.categoryId,
        debouncedQuery,
        activeProfile
      );

      if (active) {
        setItems(itemRows);
        setLoading(false);
      }
    }

    loadItems();

    return () => {
      active = false;
    };
  }, [activeProfile, debouncedQuery, route.params.categoryId]);

  useEffect(() => {
    if (category) {
      if (isVacinacao || isMedicamentos || isExames || isDiagnosticos) {
        navigation.setOptions({ headerShown: false });
      } else {
        navigation.setOptions({ title: category.name, headerShown: true });
      }
    }
  }, [category, navigation, isVacinacao, isMedicamentos, isExames, isDiagnosticos]);

  async function handleToggleFavorite(itemId: string) {
    await toggleFavorite(itemId);
    setFavoriteIds(await getFavoriteIds());
  }

  function openItem(itemId: string) {
    navigation.navigate('ItemDetail', { itemId });
  }

  function openCalculator(calculatorId: string) {
    navigation.navigate('Calculator', { calculatorId });
  }

  function toggleProfile(profile: CategoryProfile) {
    setActiveProfile((currentProfile) => (currentProfile === profile ? undefined : profile));
  }

  if (!category && !loading) {
    return (
      <ScreenContainer scroll>
        <EmptyState
          message="Esta área não foi encontrada no banco local."
          title="Área indisponível"
        />
      </ScreenContainer>
    );
  }

  if (category && isAltas) {
    return (
      <AltasCategoryContent
        allItems={allCategoryItems}
        category={category}
        favoriteIds={favoriteIds}
        items={items}
        loading={loading}
        onOpenItem={openItem}
        onQueryChange={setQuery}
        onToggleFavorite={handleToggleFavorite}
        query={query}
      />
    );
  }

  if (category && isAdmissoes) {
    return (
      <AdmissoesCategoryContent
        allItems={allCategoryItems}
        category={category}
        favoriteIds={favoriteIds}
        items={items}
        loading={loading}
        onOpenItem={openItem}
        onQueryChange={setQuery}
        onToggleFavorite={handleToggleFavorite}
        query={query}
      />
    );
  }

  if (category && isAnotacoes) {
    return (
      <AnotacoesCategoryContent
        allItems={allCategoryItems}
        category={category}
        favoriteIds={favoriteIds}
        items={items}
        loading={loading}
        onOpenItem={openItem}
        onQueryChange={setQuery}
        onToggleFavorite={handleToggleFavorite}
        query={query}
      />
    );
  }

  if (category && isMedicamentos) {
    return (
      <MedicationsCategoryContent
        category={category}
        favoriteIds={favoriteIds}
        onOpenItem={openItem}
        onToggleFavorite={handleToggleFavorite}
      />
    );
  }

  if (category && isVacinacao) {
    return (
      <VaccinationHomeScreen
        allItems={allCategoryItems}
        favoriteIds={favoriteIds}
        onOpenItem={openItem}
        onToggleFavorite={handleToggleFavorite}
        category={category}
        items={items}
        loading={loading}
      />
    );
  }

  if (category && isExames) {
    return (
      <ExamsHomeScreen
        category={category}
      />
    );
  }

  if (category && isDiagnosticos) {
    return (
      <DiagnosisHomeScreen
        category={category}
      />
    );
  }

  return (
    <ScreenContainer scroll>
      <View
        style={[
          sharedStyles.cardElevated,
          styles.hero,
          { backgroundColor: colors.card, borderColor: colors.border }
        ]}
      >
        <View style={styles.heroTop}>
          <IconThumbnail
            accentColor={category?.color ?? colors.teal}
            iconName={category && !areaIcons[category.id] ? getCategoryIcon(category.id) : undefined}
            iconSource={category ? areaIcons[category.id] : undefined}
            applyTintColor={false}
            label={category?.icon ?? 'CT'}
            size="md"
          />

          <View style={styles.heroCopy}>
            <Text style={styles.eyebrow}>Área</Text>
            <Text style={[styles.title, { color: colors.text }]}>{category?.name ?? 'Carregando'}</Text>
          </View>
        </View>

        <Text style={[styles.description, { color: colors.textSecondary }]}>
          {category
            ? categorySummaries[category.id] ?? 'Conteúdos práticos para consulta offline.'
            : 'Carregando conteúdos da área.'}
        </Text>
      </View>

      <SearchBar
        compact
        onChangeText={setQuery}
        placeholder={`Buscar em ${category?.name ?? 'área'}...`}
        value={query}
      />

      {profiles.length > 1 ? (
        <View style={styles.profileFilterBlock}>
          <View style={styles.filterHeader}>
            <Ionicons color={colors.primary} name="filter" size={16} />
            <Text style={[styles.filterTitle, { color: colors.text }]}>Filtrar por perfil</Text>
          </View>
          <View style={styles.chipRow}>
            {profiles.map((profile) => {
              const active = profile === activeProfile;

              return (
                <Pressable
                  key={profile}
                  onPress={() => toggleProfile(profile)}
                  style={[
                    styles.chip,
                    { backgroundColor: colors.card, borderColor: colors.border },
                    active && { backgroundColor: colors.primarySoft, borderColor: colors.primary }
                  ]}
                >
                  <Text style={[styles.chipText, { color: active ? colors.primary : colors.textSecondary }]}>
                    {profile}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      ) : null}

      {isEscalas && groupedScales ? (
        <View style={styles.groupList}>
          {groupedScales.groups.map(({ grupo, items: grupoItems }) => (
            <View key={grupo.id} style={styles.groupBlock}>
              <View
                style={[
                  styles.groupHeader,
                  {
                    backgroundColor: colors.card,
                    borderColor: colors.border,
                    borderLeftColor: grupo.color
                  }
                ]}
              >
                <View style={[styles.groupIcon, { backgroundColor: grupo.color + '22', borderColor: grupo.color + '88' }]}>
                  <Ionicons color={grupo.color} name={grupo.icon} size={20} />
                </View>
                <View style={styles.groupTitleBlock}>
                  <Text style={[styles.groupTitle, { color: colors.text }]}>{grupo.name}</Text>
                  <Text style={[styles.groupDescription, { color: colors.textSecondary }]}>{grupo.description}</Text>
                </View>
                <View style={[styles.groupCount, { backgroundColor: grupo.color + '22' }]}>
                  <Text style={[styles.groupCountText, { color: grupo.color }]}>{grupoItems.length}</Text>
                </View>
              </View>

              {grupoItems.map((item) => (
                <Pressable
                  key={item.id}
                  onPress={() => openItem(item.id)}
                  style={({ pressed }) => [
                    styles.scaleRow,
                    {
                      backgroundColor: colors.card,
                      borderColor: colors.border,
                      borderLeftColor: grupo.color
                    },
                    pressed && styles.scaleRowPressed
                  ]}
                >
                  <View style={styles.scaleRowContent}>
                    <Text numberOfLines={1} style={[styles.scaleTitle, { color: colors.text }]}>{item.title}</Text>
                    <Text numberOfLines={2} style={[styles.scaleSubtitle, { color: colors.textSecondary }]}>{item.subtitle}</Text>
                  </View>
                  <Ionicons color={colors.muted} name="chevron-forward" size={18} />
                </Pressable>
              ))}
            </View>
          ))}

          {groupedScales.others.length > 0 ? (
            <View style={styles.groupBlock}>
              <Text style={[styles.othersLabel, { color: colors.textSecondary }]}>Outras escalas</Text>
              {groupedScales.others.map((item) => (
                <ItemCard
                  favorite={favoriteIds.includes(item.id)}
                  item={item}
                  key={item.id}
                  onPress={openItem}
                  onToggleFavorite={handleToggleFavorite}
                />
              ))}
            </View>
          ) : null}

          {groupedScales.groups.length === 0 && groupedScales.others.length === 0 ? (
            <EmptyState
               message="Tente outro termo ou remova o filtro de perfil."
               title="Nenhuma escala encontrada"
            />
          ) : null}
        </View>
      ) : isCalculadoras && groupedCalculators ? (
        <View style={styles.groupList}>
          {groupedCalculators.groups.map(({ grupo, items: grupoItems }) => (
            <View key={grupo.id} style={styles.groupBlock}>
              <View
                style={[
                  styles.groupHeader,
                  {
                    backgroundColor: colors.card,
                    borderColor: colors.border,
                    borderLeftColor: grupo.color
                  }
                ]}
              >
                <View
                  style={[
                    styles.groupIcon,
                    { backgroundColor: grupo.color + '22', borderColor: grupo.color + '88' }
                  ]}
                >
                  <Ionicons color={grupo.color} name={grupo.icon} size={20} />
                </View>
                <View style={styles.groupTitleBlock}>
                  <Text style={[styles.groupTitle, { color: colors.text }]}>{grupo.name}</Text>
                  <Text style={[styles.groupDescription, { color: colors.textSecondary }]}>{grupo.description}</Text>
                </View>
                <View style={[styles.groupCount, { backgroundColor: grupo.color + '22' }]}>
                  <Text style={[styles.groupCountText, { color: grupo.color }]}>{grupoItems.length}</Text>
                </View>
              </View>

              {grupoItems.map((calc) => (
                <Pressable
                  key={calc.id}
                  onPress={() => openCalculator(calc.id)}
                  style={({ pressed }) => [
                    styles.scaleRow,
                    {
                      backgroundColor: colors.card,
                      borderColor: colors.border,
                      borderLeftColor: grupo.color
                    },
                    pressed && styles.scaleRowPressed
                  ]}
                >
                  <View style={styles.scaleRowContent}>
                    <Text numberOfLines={1} style={[styles.scaleTitle, { color: colors.text }]}>{calc.title}</Text>
                    <Text numberOfLines={2} style={[styles.scaleSubtitle, { color: colors.textSecondary }]}>{calc.subtitle}</Text>
                  </View>
                  <Ionicons color={colors.muted} name="chevron-forward" size={18} />
                </Pressable>
              ))}
            </View>
          ))}

          {groupedCalculators.groups.length === 0 ? (
            <EmptyState
              message="Tente outro termo de busca."
              title="Nenhuma calculadora encontrada"
            />
          ) : null}
        </View>
      ) : (
        <>
          <Text style={[styles.resultLabel, { color: colors.text }]}>
            {loading
              ? 'Carregando itens'
              : `${items.length} ${items.length === 1 ? 'item' : 'itens'}`}
          </Text>

          {items.length > 0 ? (
            items.map((item) => (
              <ItemCard
                favorite={favoriteIds.includes(item.id)}
                item={item}
                key={item.id}
                onPress={openItem}
                onToggleFavorite={handleToggleFavorite}
              />
            ))
          ) : (
            <EmptyState
              message="Tente outro termo ou remova o filtro de perfil."
              title="Nenhum item encontrado"
            />
          )}
        </>
      )}
    </ScreenContainer>
  );
}

const getStyles = (colors: AppThemeColors) =>
  StyleSheet.create({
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
      gap: spacing.sm
    },
    chipText: {
      ...typography.caption,
      color: colors.textSecondary
    },
    chipTextActive: {
      color: colors.primary
    },
    description: {
      ...typography.body,
      color: colors.textSecondary,
      marginTop: spacing.md
    },
    eyebrow: {
      ...sharedStyles.eyebrow
    },
    filterHeader: {
      alignItems: 'center',
      flexDirection: 'row',
      gap: spacing.xs,
      marginBottom: spacing.sm
    },
    filterTitle: {
      ...typography.caption,
      color: colors.text
    },
    groupBlock: {
      marginBottom: spacing.lg
    },
    groupCount: {
      alignItems: 'center',
      borderRadius: 10,
      justifyContent: 'center',
      minWidth: 28,
      paddingHorizontal: 8,
      paddingVertical: 4
    },
    groupCountText: {
      fontSize: 12,
      fontWeight: '900'
    },
    groupDescription: {
      color: colors.textSecondary,
      fontSize: 12,
      marginTop: 2
    },
    groupHeader: {
      alignItems: 'center',
      backgroundColor: colors.card,
      borderColor: colors.border,
      borderLeftWidth: 4,
      borderRadius: radius.md,
      borderWidth: 1,
      flexDirection: 'row',
      gap: spacing.sm,
      marginBottom: spacing.sm,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm
    },
    groupIcon: {
      alignItems: 'center',
      borderRadius: 10,
      borderWidth: 1,
      height: 40,
      justifyContent: 'center',
      width: 40
    },
    groupList: {
      marginTop: spacing.lg
    },
    groupTitle: {
      color: colors.text,
      fontSize: 15,
      fontWeight: '800'
    },
    groupTitleBlock: {
      flex: 1
    },
    hero: {
      marginBottom: spacing.md
    },
    heroCopy: {
      flex: 1
    },
    heroTop: {
      alignItems: 'center',
      flexDirection: 'row',
      gap: spacing.md
    },
    othersLabel: {
      color: colors.textSecondary,
      fontSize: 13,
      fontWeight: '700',
      marginBottom: spacing.sm,
      textTransform: 'uppercase'
    },
    profileFilterBlock: {
      marginTop: spacing.lg
    },
    resultLabel: {
      ...typography.cardTitle,
      color: colors.text,
      marginBottom: spacing.md,
      marginTop: spacing.lg
    },
    scaleRow: {
      alignItems: 'center',
      backgroundColor: colors.card,
      borderColor: colors.border,
      borderLeftWidth: 3,
      borderRadius: radius.md,
      borderWidth: 1,
      flexDirection: 'row',
      gap: spacing.sm,
      marginBottom: 6,
      marginLeft: spacing.md,
      paddingHorizontal: spacing.md,
      paddingVertical: 10
    },
    scaleRowContent: {
      flex: 1
    },
    scaleRowPressed: {
      opacity: 0.78,
      transform: [{ scale: 0.99 }]
    },
    scaleSubtitle: {
      color: colors.textSecondary,
      fontSize: 12,
      marginTop: 2
    },
    scaleTitle: {
      color: colors.text,
      fontSize: 14,
      fontWeight: '700'
    },
    title: {
      ...typography.screenTitle,
      color: colors.text,
      fontSize: 26
    }
  });
