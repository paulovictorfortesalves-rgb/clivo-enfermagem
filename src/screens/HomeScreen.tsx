import { type ComponentProps, useCallback, useState } from 'react';
import {
  Dimensions,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import {
  CompositeNavigationProp,
  useFocusEffect,
  useNavigation
} from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  getCategories,
  getRecentItemRows,
  getRecentItems
} from '../services/contentService';
import { AirmedysChatWidget } from '../components/home/AirmedysChatWidget';
import { FloatingAirmedysButton } from '../components/home/FloatingAirmedysButton';
import { HomeQuickMenu } from '../components/home/HomeQuickMenu';
import type { HomeQuickMenuTarget } from '../components/home/HomeQuickMenu';
import { HomeNotificationsPanel } from '../components/home/HomeNotificationsPanel';
import { useAirmedys } from '../contexts/AirmedysContext';
import type { AssistantMessage } from '../services/assistantService';
import { getInitialAssistantMessage } from '../services/assistantService';
import { spacing, useAppTheme } from '../theme';
import { AnimatedPressableCard } from '../components/AnimatedPressableCard';
import { getAreaVisual } from '../theme/lightTheme';
import { RootStackParamList, RootTabParamList } from '../navigation/types';
import { Category, ClinicalItem, RecentItem } from '../types/content';
import { areaIcons } from '../assets/icons/areas/areaIcons';

const homeHeroCard = require('../../assets/home/home_hero_card.png');

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const HERO_WIDTH = SCREEN_WIDTH - 32;
const HERO_ASPECT_RATIO = 1536 / 864;
const HERO_HEIGHT = HERO_WIDTH / HERO_ASPECT_RATIO;
const QUICK_CARD_GAP = 10;
const LIGHT_BODY_HORIZONTAL_PADDING = 20;
const RECENT_LIMIT = 10;
const QUICK_ACCESS_ORDER = [
  'evolucoes',
  'admissoes',
  'altas',
  'anotacoes',
  'calculadoras',
  'escalas',
  'procedimentos',
  'medicamentos',
  'protocolos',
  'vacinacao',
  'exames',
  'diagnosticos'
];

type IoniconName = ComponentProps<typeof Ionicons>['name'];

type QuickAccessMeta = {
  icon: IoniconName;
  iconBg: string;
  iconColor: string;
  subtitle: string;
  title?: string;
};

const QUICK_ACCESS_META: Record<string, QuickAccessMeta> = {
  evolucoes: {
    icon: 'document-text-outline',
    iconBg: '#DDF8EF',
    iconColor: '#14B8A6',
    subtitle: 'Registros e modelos'
  },
  admissoes: {
    icon: 'person-add-outline',
    iconBg: '#EFE4FF',
    iconColor: '#8B5CF6',
    subtitle: 'Admissões e triagens'
  },
  altas: {
    icon: 'bed-outline',
    iconBg: '#FFF1D6',
    iconColor: '#D97706',
    subtitle: 'Altas e desfechos'
  },
  anotacoes: {
    icon: 'clipboard-outline',
    iconBg: '#FFE2E2',
    iconColor: '#E11D48',
    subtitle: 'Registros rápidos'
  },
  calculadoras: {
    icon: 'calculator-outline',
    iconBg: '#E3F2FF',
    iconColor: '#2563EB',
    subtitle: 'Cálculos essenciais',
    title: 'Cálculos'
  },
  escalas: {
    icon: 'bar-chart-outline',
    iconBg: '#F0E5FF',
    iconColor: '#7C3AED',
    subtitle: 'Avaliações clínicas'
  },
  procedimentos: {
    icon: 'medical-outline',
    iconBg: '#DDF8EF',
    iconColor: '#14B8A6',
    subtitle: 'Passo a passo',
    title: 'Procedim.'
  },
  medicamentos: {
    icon: 'medkit-outline',
    iconBg: '#E3F2FF',
    iconColor: '#2563EB',
    subtitle: 'Consulta segura',
    title: 'Medic.'
  },
  protocolos: {
    icon: 'shield-checkmark-outline',
    iconBg: '#FFE2E2',
    iconColor: '#DC2626',
    subtitle: 'Condutas e rotinas'
  },
  vacinacao: {
    icon: 'shield-checkmark-outline',
    iconBg: '#DCFCE7',
    iconColor: '#22C55E',
    subtitle: 'Calendário e vacinas',
    title: 'Vacinação'
  },
  exames: {
    icon: 'flask-outline',
    iconBg: '#E6FFFA',
    iconColor: '#14B8A6',
    subtitle: 'Interpretação e valores',
    title: 'Exames'
  },
  diagnosticos: {
    icon: 'pulse-outline',
    iconBg: '#E6F4EA',
    iconColor: '#10B981',
    subtitle: 'Raciocínio rápido',
    title: 'Diag. & Condutas'
  }
};

function isSameCalendarDay(date: Date, reference: Date) {
  return (
    date.getFullYear() === reference.getFullYear() &&
    date.getMonth() === reference.getMonth() &&
    date.getDate() === reference.getDate()
  );
}

function formatRecentViewedAt(viewedAt?: string) {
  if (!viewedAt) {
    return 'Acessado recentemente';
  }

  const normalizedDate = viewedAt.includes('T')
    ? viewedAt
    : viewedAt.replace(' ', 'T');
  const date = new Date(normalizedDate);

  if (Number.isNaN(date.getTime())) {
    return 'Acessado recentemente';
  }

  const now = new Date();
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  const time = date.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit'
  });

  if (isSameCalendarDay(date, now)) {
    return `Hoje, ${time}`;
  }

  if (isSameCalendarDay(date, yesterday)) {
    return `Ontem, ${time}`;
  }

  const day = date.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit'
  });

  return `${day}, ${time}`;
}

type HomeNavigation = CompositeNavigationProp<
  BottomTabNavigationProp<RootTabParamList>,
  NativeStackNavigationProp<RootStackParamList>
>;

export function HomeScreen() {
  const navigation = useNavigation<HomeNavigation>();
  const { colors, isDark, theme } = useAppTheme();
  
  const {
    openAirmedys,
    minimizeAirmedys,
    isMinimized: isAirmedysChatMinimized,
    messages: airmedysMessages
  } = useAirmedys();

  const [categories, setCategories] = useState<Category[]>([]);
  const [recentItems, setRecentItems] = useState<ClinicalItem[]>([]);
  const [recentItemRows, setRecentItemRows] = useState<RecentItem[]>([]);
  const [isQuickMenuOpen, setIsQuickMenuOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [hasUnreadNotifications, setHasUnreadNotifications] = useState(true);

  const { width: screenWidth } = useWindowDimensions();
  const quickCardWidth =
    (screenWidth - LIGHT_BODY_HORIZONTAL_PADDING * 2 - QUICK_CARD_GAP * 2) / 3;
  const recentCardWidth = screenWidth < 380 ? 190 : 205;
  const recentViewedAtByItemId = recentItemRows.reduce<Record<string, string>>(
    (acc, row) => {
      acc[row.item_id] = row.viewed_at;
      return acc;
    },
    {}
  );
  const quickAccessCategories = [
    ...QUICK_ACCESS_ORDER.map((categoryId) => {
      if (categoryId === 'diagnosticos') {
        return {
          id: 'diagnosticos',
          name: 'Diagnósticos e Condutas',
          icon: 'DC',
          color: '#10B981'
        };
      }
      return categories.find((category) => category.id === categoryId);
    }).filter((category): category is Category => Boolean(category)),
    ...categories.filter(
      (category) => !QUICK_ACCESS_ORDER.includes(category.id)
    )
  ];

  const loadHome = useCallback(async () => {
    const [categoryRows, recentRows, recentItemRows] = await Promise.all([
      getCategories(),
      getRecentItems(RECENT_LIMIT),
      getRecentItemRows(RECENT_LIMIT)
    ]);

    setCategories(categoryRows);
    setRecentItems(recentRows);
    setRecentItemRows(recentItemRows);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadHome();
    }, [loadHome])
  );

  function openItem(itemId: string) {
    navigation.navigate('ItemDetail', { itemId });
  }

  function openCategory(category: Category) {
    navigation.navigate('Category', { categoryId: category.id });
  }

  function openAreas() {
    navigation.navigate('Áreas');
  }

  function openRecentHistory() {
    navigation.navigate('Buscar');
  }

  function handleQuickMenuNavigate(target: HomeQuickMenuTarget) {
    setIsQuickMenuOpen(false);

    switch (target) {
      case 'areas':
        openAreas();
        return;
      case 'search':
        navigation.navigate('Buscar');
        return;
      case 'favorites':
        navigation.navigate('Favoritos');
        return;
      case 'airmedys':
        openAirmedys();
        return;
      case 'calculators':
        navigation.navigate('Category', { categoryId: 'calculadoras' });
        return;
      case 'scales':
        navigation.navigate('Category', { categoryId: 'escalas' });
        return;
      case 'cprTimer':
        navigation.navigate('CprTimer');
        return;
      case 'aiSettings':
        navigation.navigate('AiSettings');
        return;
      case 'settings':
      case 'about':
        navigation.navigate('Settings');
        return;
      default:
        navigation.navigate('Mais');
    }
  }

  function openNotifications() {
    setIsNotificationsOpen(true);
  }

  function markNotificationsAsRead() {
    setHasUnreadNotifications(false);
  }

  return (
    <SafeAreaView
      edges={['top']}
      style={[styles.safeArea, { backgroundColor: colors.background }]}
    >
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          style={[styles.scroll, { backgroundColor: colors.background }]}
        >
      {/* ── Header ── */}
      <View style={styles.topBar}>
        <Pressable
          accessibilityLabel="Abrir menu"
          hitSlop={8}
          onPress={() => setIsQuickMenuOpen(true)}
          style={[
            styles.headerButton,
            { backgroundColor: colors.surface, borderColor: colors.border }
          ]}
        >
          <Ionicons color={colors.text} name="menu-outline" size={25} />
        </Pressable>

        <View style={styles.headerCenter}>
          <Ionicons color={colors.success} name="fitness-outline" size={44} />
          <View style={styles.headerTextBlock}>
            <Text
              adjustsFontSizeToFit
              minimumFontScale={0.78}
              numberOfLines={1}
              style={[styles.homeTitle, { color: colors.text }]}
            >
              Consulta prática
            </Text>
            <Text
              adjustsFontSizeToFit
              minimumFontScale={0.82}
              numberOfLines={1}
              style={[styles.homeSubtitle, { color: colors.success }]}
            >
              para estágio e plantão
            </Text>
          </View>
        </View>

        <Pressable
          accessibilityLabel="Notificações"
          hitSlop={8}
          onPress={openNotifications}
          style={[
            styles.headerButton,
            { backgroundColor: colors.surface, borderColor: colors.border }
          ]}
        >
          <Ionicons color={colors.text} name="notifications-outline" size={24} />
          {hasUnreadNotifications ? (
            <View
              style={[
                styles.notificationDot,
                {
                  backgroundColor: colors.success,
                  borderColor: colors.surface
                }
              ]}
            />
          ) : null}
        </Pressable>
      </View>

      {/* ── Hero card ── */}
      <View style={styles.heroWrapper}>
        <Image
          accessibilityIgnoresInvertColors
          resizeMode="cover"
          source={homeHeroCard}
          style={styles.heroImage}
        />
      </View>


      <View style={[styles.lightBody, { backgroundColor: colors.background }]}>
        {/* ── Quick access ── */}
        <View style={styles.quickSectionHeader}>
          <View style={styles.quickSectionCopy}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Acesso rápido</Text>
            <Text style={[styles.sectionSubtitle, { color: colors.textSecondary }]}>
              Navegue pelas principais áreas
            </Text>
          </View>
          <Pressable
            accessibilityLabel="Ver todas as áreas"
            hitSlop={8}
            onPress={openAreas}
            style={styles.seeAllButton}
          >
            <Text style={styles.seeAllText}>Ver todas</Text>
            <Ionicons color="#14B8A6" name="chevron-forward" size={15} />
          </Pressable>
        </View>

        <View style={styles.quickGrid}>
          {quickAccessCategories.map((category) => {
            const baseMeta = QUICK_ACCESS_META[category.id];
            const visual = getAreaVisual(category.id, category.color, theme.mode);
            const meta = {
              icon: visual.icon,
              iconBg: visual.iconBg,
              iconColor: visual.iconColor,
              subtitle: baseMeta?.subtitle ?? visual.subtitle,
              title: baseMeta?.title
            };

            return (
              <AnimatedPressableCard
                accessibilityLabel={`Abrir ${category.name}`}
                accessibilityRole="button"
                key={category.id}
                onPress={() => openCategory(category)}
                style={[
                  styles.quickCard,
                  { width: quickCardWidth },
                  {
                    backgroundColor: colors.card,
                    borderColor: colors.border,
                    shadowOpacity: isDark ? 0 : 0.04
                  }
                ]}
              >
                <View style={[styles.quickIconBox, { backgroundColor: meta.iconBg }]}>
                  {areaIcons[category.id] ? (
                    <Image
                      source={areaIcons[category.id]}
                      style={styles.quickAccessIcon}
                      resizeMode="contain"
                    />
                  ) : (
                    <Ionicons color={meta.iconColor} name={meta.icon} size={23} />
                  )}
                </View>
                <Text
                  ellipsizeMode="tail"
                  numberOfLines={2}
                  style={[styles.quickCardTitle, { color: colors.text }]}
                >
                  {meta.title ?? category.name}
                </Text>
                <Text
                  ellipsizeMode="tail"
                  numberOfLines={2}
                  style={[styles.quickCardSubtitle, { color: colors.textSecondary }]}
                >
                  {meta.subtitle}
                </Text>
              </AnimatedPressableCard>
            );
          })}
        </View>

        {/* ── Recentes ── */}
        <View style={styles.recentSection}>
          <View style={styles.recentHeader}>
            <View style={styles.recentHeaderCopy}>
              <Text style={[styles.recentSectionTitle, { color: colors.text }]}>Recentes</Text>
              <Text style={[styles.recentSubtitle, { color: colors.textSecondary }]}>
                Acesse rapidamente o que você consultou por último.
              </Text>
            </View>
            <Pressable
              accessibilityLabel="Ver todos os recentes"
              hitSlop={8}
              onPress={openRecentHistory}
              style={styles.recentSeeAllButton}
            >
              <Text style={styles.seeAllText}>Ver todas</Text>
              <Ionicons color="#14B8A6" name="chevron-forward" size={15} />
            </Pressable>
          </View>

          {recentItems.length > 0 ? (
            <ScrollView
              contentContainerStyle={styles.recentList}
              horizontal
              showsHorizontalScrollIndicator={false}
            >
              {recentItems.map((item) => {
                const visual = getAreaVisual(item.category_id, item.category_color, theme.mode);
                const meta = {
                  icon: visual.icon,
                  iconBg: visual.iconBg,
                  iconColor: visual.iconColor
                };

                return (
                  <AnimatedPressableCard
                    accessibilityLabel={`Abrir ${item.title}`}
                    accessibilityRole="button"
                    key={item.id}
                    onPress={() => openItem(item.id)}
                    style={[
                      styles.recentCard,
                      { width: recentCardWidth },
                      {
                        backgroundColor: colors.card,
                        borderColor: colors.border,
                        shadowOpacity: isDark ? 0 : 0.05
                      }
                    ]}
                  >
                    <View style={styles.recentCardTop}>
                      <View style={[styles.recentIconBox, { backgroundColor: meta.iconBg }]}>
                        <Ionicons color={meta.iconColor} name={meta.icon} size={23} />
                      </View>
                      <Ionicons color={colors.muted} name="star-outline" size={18} />
                    </View>

                    <Text
                      numberOfLines={1}
                      style={[styles.recentCategory, { color: meta.iconColor }]}
                    >
                      {item.category_name ?? item.category_id}
                    </Text>
                    <Text
                      ellipsizeMode="tail"
                      numberOfLines={2}
                      style={[styles.recentItemTitle, { color: colors.text }]}
                    >
                      {item.title}
                    </Text>

                    <View style={styles.recentMetaRow}>
                      <Ionicons color={colors.muted} name="time-outline" size={13} />
                      <Text numberOfLines={1} style={[styles.recentMetaText, { color: colors.muted }]}>
                        {formatRecentViewedAt(recentViewedAtByItemId[item.id])}
                      </Text>
                    </View>
                  </AnimatedPressableCard>
                );
              })}
            </ScrollView>
          ) : (
            <View
              style={[
                styles.recentEmptyCard,
                { backgroundColor: colors.card, borderColor: colors.border }
              ]}
            >
              <View style={[styles.recentEmptyIcon, { backgroundColor: colors.primarySoft }]}>
                <Ionicons color={colors.primary} name="time-outline" size={22} />
              </View>
              <View style={styles.recentEmptyCopy}>
                <Text style={[styles.recentEmptyTitle, { color: colors.text }]}>
                  Nenhum item recente ainda
                </Text>
                <Text style={[styles.recentEmptyText, { color: colors.textSecondary }]}>
                  Os conteúdos acessados aparecerão aqui.
                </Text>
              </View>
            </View>
          )}
        </View>
      </View>
        </ScrollView>
        <FloatingAirmedysButton
          hasActiveConversation={isAirmedysChatMinimized || airmedysMessages.length > 1}
          onPress={() => openAirmedys()}
        />
        <HomeQuickMenu
          onClose={() => setIsQuickMenuOpen(false)}
          onNavigate={handleQuickMenuNavigate}
          visible={isQuickMenuOpen}
        />
        <HomeNotificationsPanel
          hasUnread={hasUnreadNotifications}
          onClose={() => setIsNotificationsOpen(false)}
          onMarkAsRead={markNotificationsAsRead}
          onOpenAirmedys={() => openAirmedys()}
          visible={isNotificationsOpen}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  heroImage: {
    borderRadius: 22,
    height: '100%',
    width: '100%'
  },
  heroWrapper: {
    alignSelf: 'stretch',
    backgroundColor: 'transparent',
    borderRadius: 22,
    height: HERO_HEIGHT,
    marginBottom: 22,
    marginTop: 18,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 4
  },
  headerButton: {
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 1,
    height: 52,
    justifyContent: 'center',
    position: 'relative',
    width: 52
  },
  headerCenter: {
    alignItems: 'center',
    flex: 1,
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'center',
    minWidth: 0
  },
  headerTextBlock: {
    flexShrink: 1,
    minWidth: 0
  },
  homeSubtitle: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: -1
  },
  homeTitle: {
    fontSize: 28,
    fontWeight: '900',
    lineHeight: 33
  },
  lightBody: {
    backgroundColor: '#F8FAFC',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    flex: 1,
    marginHorizontal: -spacing.md,
    marginTop: 0,
    paddingBottom: 190,
    paddingHorizontal: 20,
    paddingTop: 24
  },
  quickCard: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E5E7EB',
    borderRadius: 18,
    borderWidth: 1,
    elevation: 1,
    minHeight: 118,
    padding: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.04,
    shadowRadius: 6
  },
  quickCardPressed: {
    opacity: 0.86,
    transform: [{ scale: 0.98 }]
  },
  quickCardSubtitle: {
    color: '#64748B',
    fontSize: 11.5,
    fontWeight: '500',
    lineHeight: 14,
    marginTop: 4
  },
  quickCardTitle: {
    color: '#111827',
    fontSize: 13.5,
    fontWeight: '800',
    lineHeight: 17
  },
  quickGrid: {
    columnGap: QUICK_CARD_GAP,
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: 12
  },
  quickIconBox: {
    alignItems: 'center',
    borderRadius: 14,
    height: 42,
    justifyContent: 'center',
    marginBottom: 10,
    width: 42
  },
  quickAccessIcon: {
    height: 30,
    width: 30
  },
  quickSectionCopy: {
    flex: 1,
    paddingRight: 12
  },
  quickSectionHeader: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14
  },
  recentCard: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E5E7EB',
    borderRadius: 18,
    borderWidth: 1,
    elevation: 2,
    minHeight: 124,
    padding: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8
  },
  recentCardPressed: {
    opacity: 0.86,
    transform: [{ scale: 0.98 }]
  },
  recentCardTop: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10
  },
  recentCategory: {
    fontSize: 11,
    fontWeight: '800',
    marginBottom: 4,
    textTransform: 'uppercase'
  },
  recentEmptyCard: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderColor: '#E5E7EB',
    borderRadius: 18,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 12,
    padding: 16
  },
  recentEmptyCopy: {
    flex: 1
  },
  recentEmptyIcon: {
    alignItems: 'center',
    backgroundColor: '#DDF8EF',
    borderRadius: 14,
    height: 42,
    justifyContent: 'center',
    width: 42
  },
  recentEmptyText: {
    color: '#64748B',
    fontSize: 13,
    fontWeight: '500',
    lineHeight: 18,
    marginTop: 3
  },
  recentEmptyTitle: {
    color: '#111827',
    fontSize: 14,
    fontWeight: '800'
  },
  recentHeader: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14
  },
  recentHeaderCopy: {
    flex: 1,
    paddingRight: 12
  },
  recentIconBox: {
    alignItems: 'center',
    borderRadius: 14,
    height: 42,
    justifyContent: 'center',
    width: 42
  },
  recentItemTitle: {
    color: '#111827',
    fontSize: 14,
    fontWeight: '800',
    lineHeight: 18
  },
  recentList: {
    gap: 12,
    paddingRight: 20
  },
  recentMetaRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 4,
    marginTop: 10
  },
  recentMetaText: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '500'
  },
  recentSeeAllButton: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 4,
    paddingTop: 6
  },
  recentSection: {
    marginTop: 34
  },
  recentSectionTitle: {
    color: '#111827',
    fontSize: 24,
    fontWeight: '900'
  },
  recentSubtitle: {
    color: '#64748B',
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 20,
    marginTop: 4
  },
  safeArea: {
    backgroundColor: '#07090D',
    flex: 1
  },
  scroll: {
    backgroundColor: '#07090D',
    flex: 1
  },
  scrollContent: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md
  },
  sectionSubtitle: {
    color: '#64748B',
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 20,
    marginTop: 4
  },
  sectionTitle: {
    color: '#111827',
    fontSize: 22,
    fontWeight: '900'
  },
  seeAllButton: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 4,
    paddingTop: 4
  },
  seeAllText: {
    color: '#14B8A6',
    fontSize: 14,
    fontWeight: '700'
  },
  notificationDot: {
    borderRadius: 5,
    borderWidth: 1,
    height: 9,
    position: 'absolute',
    right: 11,
    top: 10,
    width: 9
  },
  topBar: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'space-between',
    marginBottom: 4,
    paddingBottom: 18,
    paddingHorizontal: 4,
    paddingTop: 2
  }
});
