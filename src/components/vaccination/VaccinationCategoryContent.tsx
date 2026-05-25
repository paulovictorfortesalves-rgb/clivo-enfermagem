import { useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

import { AnimatedPressableCard } from '../AnimatedPressableCard';
import { AnimatedFavoriteButton } from '../AnimatedFavoriteButton';
import { AnimatedListItem } from '../AnimatedListItem';
import { AnimatedFilterChip } from '../AnimatedFilterChip';

import { EmptyState } from '../EmptyState';
import { ScreenContainer } from '../ScreenContainer';
import { IconThumbnail } from '../IconThumbnail';
import { areaIcons } from '../../assets/icons/areas/areaIcons';
import { getPatientProfileIcon } from '../../assets/icons/patientProfiles/getPatientProfileIcon';
import { Image } from 'react-native';
import { Category, ClinicalItem } from '../../types/content';
import { VaccinationItem, VaccinationCategory } from '../../types/vaccination';
import { lightShadow, darkShadow } from '../../theme/lightTheme';
import { sharedStyles, spacing, typography, useAppTheme, type AppThemeColors } from '../../theme';

type VaccinationCategoryContentProps = {
  allItems: ClinicalItem[];
  category: Category;
  favoriteIds: string[];
  items: ClinicalItem[];
  loading: boolean;
  onOpenItem: (itemId: string) => void;
  onQueryChange: (query: string) => void;
  onToggleFavorite: (itemId: string) => void;
  query: string;
};

type VaccinationFilter =
  | 'todos'
  | 'crianca'
  | 'adolescente'
  | 'adulto'
  | 'idoso'
  | 'gestante'
  | 'profissional-saude'
  | 'atraso-vacinal'
  | 'campanhas';

type QuickFilter = {
  id: VaccinationFilter;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
};

const accent = '#22C55E';

const quickFilters: QuickFilter[] = [
  { icon: 'apps-outline', id: 'todos', label: 'Todos' },
  { icon: 'happy-outline', id: 'crianca', label: 'Criança' },
  { icon: 'body-outline', id: 'adolescente', label: 'Adolescente' },
  { icon: 'person-outline', id: 'adulto', label: 'Adulto' },
  { icon: 'accessibility-outline', id: 'idoso', label: 'Idoso' },
  { icon: 'rose-outline', id: 'gestante', label: 'Gestante' },
  { icon: 'medkit-outline', id: 'profissional-saude', label: 'Profissional' },
  { icon: 'alert-circle-outline', id: 'atraso-vacinal', label: 'Atrasadas' },
  { icon: 'megaphone-outline', id: 'campanhas', label: 'Campanhas' }
];

export function parseVaccinationItem(item: ClinicalItem): VaccinationItem | null {
  try {
    return JSON.parse(item.content) as VaccinationItem;
  } catch (e) {
    return null;
  }
}

export function VaccinationCategoryContent({
  category,
  favoriteIds,
  items,
  loading,
  onOpenItem,
  onQueryChange,
  onToggleFavorite,
  query
}: VaccinationCategoryContentProps) {
  const { colors, isDark } = useAppTheme();
  const [activeFilter, setActiveFilter] = useState<VaccinationFilter>('todos');

  const favoriteSet = useMemo(() => new Set(favoriteIds), [favoriteIds]);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const parsed = parseVaccinationItem(item);
      if (!parsed) return false;

      if (activeFilter === 'todos') {
        return true;
      }
      if (activeFilter === 'crianca') {
        return parsed.ageGroups.includes('crianca') || parsed.ageGroups.includes('ao-nascer');
      }
      if (activeFilter === 'adolescente') {
        return parsed.ageGroups.includes('adolescente');
      }
      if (activeFilter === 'adulto') {
        return parsed.ageGroups.includes('adulto');
      }
      if (activeFilter === 'idoso') {
        return parsed.ageGroups.includes('idoso') || parsed.tags.includes('geriatria') || parsed.tags.includes('idoso');
      }
      if (activeFilter === 'gestante') {
        return parsed.ageGroups.includes('gestante') || parsed.tags.includes('pré-natal') || parsed.tags.includes('gestantes');
      }
      if (activeFilter === 'profissional-saude') {
        return parsed.ageGroups.includes('profissional-saude') || parsed.tags.includes('profissional de saúde');
      }
      if (activeFilter === 'atraso-vacinal') {
        return (
          parsed.category === 'atraso-vacinal' ||
          parsed.tags.includes('atraso') ||
          parsed.tags.includes('atraso vacinal') ||
          parsed.tags.includes('resgate') ||
          parsed.tags.includes('sem cartão')
        );
      }
      if (activeFilter === 'campanhas') {
        return parsed.tags.includes('campanha') || parsed.tags.includes('anual');
      }
      return true;
    });
  }, [items, activeFilter]);

  const sections = useMemo(() => {
    const calendars: ClinicalItem[] = [];
    const vaccines: ClinicalItem[] = [];
    const guidelines: ClinicalItem[] = [];

    for (const item of filteredItems) {
      const parsed = parseVaccinationItem(item);
      if (!parsed) continue;

      if (parsed.category === 'calendario') {
        calendars.push(item);
      } else if (parsed.category === 'vacina') {
        vaccines.push(item);
      } else {
        guidelines.push(item);
      }
    }

    return { calendars, vaccines, guidelines };
  }, [filteredItems]);

  const styles = getStyles(colors, isDark);
  const hasSearch = query.trim().length > 0;
  const totalCount = filteredItems.length;

  return (
    <ScreenContainer scroll>
      <View style={[sharedStyles.cardElevated, styles.hero, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <View style={styles.heroTop}>
          <IconThumbnail
            accentColor={isDark ? '#4ADE80' : '#22C55E'}
            iconSource={areaIcons[category.id] || areaIcons.vacinacao}
            applyTintColor={false}
            label={category.icon}
            size="lg"
          />
          <View style={styles.heroCopy}>
            <Text style={[styles.eyebrow, { color: isDark ? '#4ADE80' : '#22C55E' }]}>Área</Text>
            <Text style={[styles.title, { color: colors.text }]}>{category.name}</Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              Calendário vacinal, imunobiológicos, cuidados práticos e condutas em atraso de imunizações.
            </Text>
          </View>
        </View>
      </View>

      <View style={[styles.notice, { backgroundColor: isDark ? 'rgba(34, 197, 94, 0.08)' : '#F0FDF4', borderColor: isDark ? 'rgba(34, 197, 94, 0.2)' : '#DCFCE7' }]}>
        <Ionicons color={isDark ? '#4ADE80' : '#15803D'} name="information-circle-outline" size={20} />
        <Text style={[styles.noticeText, { color: isDark ? colors.textSecondary : '#166534' }]}>
          Dados compatíveis com o Programa Nacional de Imunização (PNI) do Ministério da Saúde. Sempre verifique contraindicações e atualizações locais.
        </Text>
      </View>

      <View style={[styles.searchBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Ionicons color={colors.textSecondary} name="search-outline" size={20} />
        <TextInput
          onChangeText={onQueryChange}
          placeholder="Buscar vacina, calendário ou cuidados..."
          placeholderTextColor={colors.textSecondary}
          returnKeyType="search"
          style={[styles.searchInput, { color: colors.text }]}
          value={query}
        />
      </View>

      <ScrollView
        contentContainerStyle={styles.quickFilterRow}
        horizontal
        showsHorizontalScrollIndicator={false}
      >
        {quickFilters.map((filter) => {
          const selected = filter.id === activeFilter;
          const brandColor = isDark ? '#4ADE80' : '#22C55E';

          return (
            <AnimatedFilterChip
              active={selected}
              activeBg={brandColor}
              inactiveBg={colors.card}
              activeBorder={brandColor}
              inactiveBorder={colors.border}
              key={filter.id}
              onPress={() => setActiveFilter(filter.id)}
              style={styles.quickChip}
            >
              {['crianca', 'adulto', 'idoso', 'gestante'].includes(filter.id) ? (
                <Image
                  source={getPatientProfileIcon(filter.id)}
                  style={{ width: 22, height: 22, marginRight: 4 }}
                  resizeMode="contain"
                />
              ) : (
                <Ionicons
                  color={selected ? '#FFFFFF' : brandColor}
                  name={filter.icon}
                  size={14}
                />
              )}
              <Text
                style={[
                  styles.quickChipText,
                  { color: brandColor },
                  selected && styles.quickChipTextActive
                ]}
              >
                {filter.label}
              </Text>
            </AnimatedFilterChip>
          );
        })}
      </ScrollView>

      <View style={styles.resultHeader}>
        <Text style={[styles.resultTitle, { color: colors.text }]}>
          {loading ? 'Carregando itens...' : `${totalCount} item${totalCount === 1 ? '' : 's'}`}
        </Text>
        <Text style={[styles.resultSubtitle, { color: colors.textSecondary }]}>
          {hasSearch || activeFilter !== 'todos'
            ? 'Filtros aplicados sobre o conteúdo de Vacinação.'
            : 'Consulta e rotinas de enfermagem.'}
        </Text>
      </View>

      <View style={styles.cardList}>
        {totalCount > 0 ? (
          <>
            {sections.calendars.length > 0 && (
              <View style={styles.sectionContainer}>
                <Text style={[styles.sectionTitle, { color: colors.text }]}>Calendários Vacinais</Text>
                <View style={styles.sectionItems}>
                  {sections.calendars.map((item, idx) => {
                    const parsed = parseVaccinationItem(item);
                    return parsed ? (
                      <AnimatedListItem index={idx} key={item.id}>
                        <VaccinationItemCard
                          favorite={favoriteSet.has(item.id)}
                          item={item}
                          onPress={onOpenItem}
                          onToggleFavorite={onToggleFavorite}
                          parsed={parsed}
                        />
                      </AnimatedListItem>
                    ) : null;
                  })}
                </View>
              </View>
            )}

            {sections.vaccines.length > 0 && (
              <View style={styles.sectionContainer}>
                <Text style={[styles.sectionTitle, { color: colors.text }]}>Imunobiológicos</Text>
                <View style={styles.sectionItems}>
                  {sections.vaccines.map((item, idx) => {
                    const parsed = parseVaccinationItem(item);
                    return parsed ? (
                      <AnimatedListItem index={idx} key={item.id}>
                        <VaccinationItemCard
                          favorite={favoriteSet.has(item.id)}
                          item={item}
                          onPress={onOpenItem}
                          onToggleFavorite={onToggleFavorite}
                          parsed={parsed}
                        />
                      </AnimatedListItem>
                    ) : null;
                  })}
                </View>
              </View>
            )}

            {sections.guidelines.length > 0 && (
              <View style={styles.sectionContainer}>
                <Text style={[styles.sectionTitle, { color: colors.text }]}>Cuidados e Diretrizes</Text>
                <View style={styles.sectionItems}>
                  {sections.guidelines.map((item, idx) => {
                    const parsed = parseVaccinationItem(item);
                    return parsed ? (
                      <AnimatedListItem index={idx} key={item.id}>
                        <VaccinationItemCard
                          favorite={favoriteSet.has(item.id)}
                          item={item}
                          onPress={onOpenItem}
                          onToggleFavorite={onToggleFavorite}
                          parsed={parsed}
                        />
                      </AnimatedListItem>
                    ) : null;
                  })}
                </View>
              </View>
            )}
          </>
        ) : (
          <EmptyState
            message="Tente outro termo de busca ou selecione outra faixa etária acima."
            title="Nenhuma vacina encontrada"
          />
        )}
      </View>
    </ScreenContainer>
  );
}

function VaccinationItemCard({
  item,
  parsed,
  favorite,
  onPress,
  onToggleFavorite
}: {
  item: ClinicalItem;
  parsed: VaccinationItem;
  favorite: boolean;
  onPress: (itemId: string) => void;
  onToggleFavorite: (itemId: string) => void;
}) {
  const { colors, isDark } = useAppTheme();
  const styles = getStyles(colors, isDark);

  const formatAgeGroup = (groups: string[]) => {
    return groups
      .map((g) => {
        const labels: Record<string, string> = {
          'ao-nascer': 'Ao nascer',
          '2-meses': '2 meses',
          '3-meses': '3 meses',
          '4-meses': '4 meses',
          '5-meses': '5 meses',
          '6-meses': '6 meses',
          '9-meses': '9 meses',
          '12-meses': '12 meses',
          '15-meses': '15 meses',
          '4-anos': '4 anos',
          crianca: 'Criança',
          adolescente: 'Adolescente',
          adulto: 'Adulto',
          idoso: 'Idoso',
          gestante: 'Gestante',
          'profissional-saude': 'Profissional',
        };
        return labels[g] || g;
      })
      .join(', ');
  };

  const brandColor = isDark ? '#4ADE80' : '#22C55E';

  return (
    <AnimatedPressableCard
      onPress={() => onPress(item.id)}
      style={[
        styles.vaccineCard,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          shadowOpacity: isDark ? 0 : 0.04
        }
      ]}
    >
      <View style={styles.cardHeader}>
        <View style={styles.cardMeta}>
          <View style={[styles.iconContainer, { backgroundColor: isDark ? 'rgba(34, 197, 94, 0.16)' : '#DCFCE7' }]}>
            {areaIcons.vacinacao ? (
              <Image
                source={areaIcons.vacinacao}
                style={{ width: 24, height: 24 }}
                resizeMode="contain"
              />
            ) : (
              <Ionicons color={brandColor} name="shield-checkmark-outline" size={20} />
            )}
          </View>
          <View style={styles.headerText}>
            <Text numberOfLines={1} style={[styles.vaccineTitle, { color: colors.text }]}>
              {parsed.title}
            </Text>
            <Text numberOfLines={1} style={[styles.vaccineCategory, { color: brandColor }]}>
              {parsed.category === 'calendario'
                ? 'Calendário Vacinal'
                : parsed.category === 'vacina'
                ? 'Imunobiológico'
                : 'Cuidados & Diretrizes'}
            </Text>
          </View>
        </View>

        <AnimatedFavoriteButton
          favorite={favorite}
          hitSlop={8}
          onPress={() => onToggleFavorite(item.id)}
          style={[
            styles.favButton,
            { backgroundColor: colors.surface, borderColor: colors.border },
            favorite && { backgroundColor: brandColor, borderColor: brandColor }
          ]}
        >
          <Ionicons
            color={favorite ? '#FFFFFF' : brandColor}
            name={favorite ? 'star' : 'star-outline'}
            size={14}
          />
        </AnimatedFavoriteButton>
      </View>

      <Text numberOfLines={2} style={[styles.vaccineSummary, { color: colors.textSecondary }]}>
        {parsed.summary}
      </Text>

      {parsed.prevents && parsed.prevents.length > 0 && (
        <Text numberOfLines={1} style={[styles.preventsText, { color: colors.textSecondary }]}>
          <Text style={{ fontWeight: '800', color: colors.text }}>Previne: </Text>
          {parsed.prevents.join(', ')}
        </Text>
      )}

      <View style={styles.cardFooter}>
        {parsed.ageGroups && parsed.ageGroups.length > 0 && (
          <View style={[styles.footerPill, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Ionicons color={colors.textSecondary} name="people-outline" size={12} />
            <Text numberOfLines={1} style={[styles.footerPillText, { color: colors.textSecondary }]}>
              {formatAgeGroup(parsed.ageGroups)}
            </Text>
          </View>
        )}

        {parsed.route && (
          <View style={[styles.footerPill, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Ionicons color={colors.textSecondary} name="git-branch-outline" size={12} />
            <Text numberOfLines={1} style={[styles.footerPillText, { color: colors.textSecondary }]}>
              {parsed.route}
            </Text>
          </View>
        )}
      </View>
    </AnimatedPressableCard>
  );
}

const getStyles = (colors: AppThemeColors, isDark: boolean) => StyleSheet.create({
  cardFooter: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 12
  },
  cardHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  cardMeta: {
    alignItems: 'center',
    flex: 1,
    flexDirection: 'row',
    gap: 10,
    marginRight: 10
  },
  cardPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.995 }]
  },
  eyebrow: {
    ...sharedStyles.eyebrow,
    fontWeight: '900'
  },
  favButton: {
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1,
    height: 32,
    justifyContent: 'center',
    width: 32
  },
  footerPill: {
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4
  },
  footerPillText: {
    fontSize: 11,
    fontWeight: '600'
  },
  headerText: {
    flex: 1
  },
  hero: {
    borderRadius: 22,
    borderWidth: 1,
    marginBottom: spacing.md,
    padding: 16
  },
  heroCopy: {
    flex: 1
  },
  heroIcon: {
    alignItems: 'center',
    borderRadius: 16,
    height: 48,
    justifyContent: 'center',
    width: 48
  },
  heroTop: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    gap: 14
  },
  iconContainer: {
    alignItems: 'center',
    borderRadius: 12,
    height: 38,
    justifyContent: 'center',
    width: 38
  },
  notice: {
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
    padding: 12
  },
  noticeText: {
    flex: 1,
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 18
  },
  preventsText: {
    fontSize: 12,
    lineHeight: 17,
    marginTop: 8
  },
  quickChip: {
    alignItems: 'center',
    borderRadius: 999,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8
  },
  quickChipActive: {
    shadowOpacity: 0
  },
  quickChipText: {
    fontSize: 12,
    fontWeight: '800'
  },
  quickChipTextActive: {
    color: '#FFFFFF'
  },
  quickFilterRow: {
    gap: 8,
    paddingBottom: 10,
    paddingTop: 14
  },
  resultHeader: {
    marginBottom: 12,
    marginTop: 10
  },
  resultSubtitle: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: '900'
  },
  searchBox: {
    ...(isDark ? darkShadow : lightShadow),
    alignItems: 'center',
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 12,
    paddingVertical: 10
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    padding: 0
  },
  sectionContainer: {
    marginBottom: spacing.lg
  },
  sectionItems: {
    gap: 10
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '900',
    marginBottom: 10
  },
  subtitle: {
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 19,
    marginTop: 4
  },
  title: {
    ...typography.screenTitle,
    fontSize: 26
  },
  vaccineCard: {
    ...(isDark ? darkShadow : lightShadow),
    borderRadius: 18,
    borderWidth: 1,
    padding: 14
  },
  vaccineCategory: {
    fontSize: 11,
    fontWeight: '800',
    marginTop: 2
  },
  vaccineSummary: {
    fontSize: 13,
    lineHeight: 19,
    marginTop: 10
  },
  vaccineTitle: {
    fontSize: 16,
    fontWeight: '900'
  },
  cardList: {
    gap: 8,
    paddingBottom: 24
  }
});

