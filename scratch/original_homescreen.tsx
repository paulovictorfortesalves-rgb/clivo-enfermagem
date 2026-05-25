import { useCallback, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import {
  CompositeNavigationProp,
  useFocusEffect,
  useNavigation
} from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { QuickAction } from '../components/QuickAction';
import { ScreenContainer } from '../components/ScreenContainer';
import { SearchBar } from '../components/SearchBar';
import { SectionHeader } from '../components/SectionHeader';
import {
  getCategories,
  getRecentItems
} from '../services/contentService';
import { getCategoryImageIcon } from '../services/iconService';
import { colors, radius, spacing } from '../theme';
import { RootStackParamList, RootTabParamList } from '../navigation/types';
import { Category, ClinicalItem } from '../types/content';

const appIcon = require('../../assets/logo/ico.png');
const damaImage = require('../../assets/icones/dama.png');

type HomeNavigation = CompositeNavigationProp<
  BottomTabNavigationProp<RootTabParamList>,
  NativeStackNavigationProp<RootStackParamList>
>;

export function HomeScreen() {
  const navigation = useNavigation<HomeNavigation>();
  const { width: screenWidth } = useWindowDimensions();
  const isSmallScreen = screenWidth < 380;
  const [query, setQuery] = useState('');
  const [categories, setCategories] = useState<Category[]>([]);
  const [recentItems, setRecentItems] = useState<ClinicalItem[]>([]);

  const loadHome = useCallback(async () => {
    const [categoryRows, recentRows] = await Promise.all([
      getCategories(),
      getRecentItems(3)
    ]);

    setCategories(categoryRows);
    setRecentItems(recentRows);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadHome();
    }, [loadHome])
  );

  function submitSearch() {
    navigation.navigate('Buscar', { initialQuery: query });
  }

  function openSettings() {
    navigation.navigate('Mais');
  }

  function openAssistant() {
    navigation.navigate('Assistant');
  }

  function openItem(itemId: string) {
    navigation.navigate('ItemDetail', { itemId });
  }

  function openCategory(category: Category) {
    navigation.navigate('Category', { categoryId: category.id });
  }

  return (
    <ScreenContainer scroll>
      {/* ÔöÇÔöÇ Header ÔöÇÔöÇ */}
      <View style={styles.topBar}>
        <Image
          accessibilityIgnoresInvertColors
          resizeMode="contain"
          source={appIcon}
          style={styles.headerIcon}
        />
        <View style={styles.headerCopy}>
          <Text style={styles.brandTitle}>Clivo Enfermagem</Text>
          <Text style={styles.brandCaption}>Consulta pr├ítica para est├ígio e plant├úo</Text>
        </View>
        <Pressable
          accessibilityLabel="Configura├º├Áes"
          hitSlop={8}
          onPress={openSettings}
          style={styles.settingsButton}
        >
          <Ionicons color={colors.accent} name="settings-outline" size={22} />
        </Pressable>
      </View>

      {/* ÔöÇÔöÇ Greeting card with dama ÔöÇÔöÇ */}
      <View style={styles.greetingCard}>
        <Image
          accessibilityIgnoresInvertColors
          source={damaImage}
          style={styles.greetingImageAbsolute}
        />
        <View style={styles.greetingContent}>
          <View style={styles.eyebrowRow}>
            <View style={styles.statusDot} />
            <Text style={styles.eyebrow}>OFFLINE E PRONTO PARA CONSULTA</Text>
          </View>

          <Text style={styles.greeting}>
            Bom{'\n'}
            <Text style={styles.greetingGreen}>plant├úo.</Text>
          </Text>

          <Text style={styles.greetingSubtitle}>
            Consulte evolu├º├Áes, admiss├Áes e protocolos sem perder tempo.
          </Text>

          <View style={styles.badgeRow}>
            <View style={styles.badge}>
              <Ionicons color={colors.success} name="flash" size={15} />
              <Text style={styles.badgeText}>Busca r├ípida</Text>
            </View>
            <View style={styles.badge}>
              <Ionicons color={colors.success} name="cloud-offline" size={15} />
              <Text style={styles.badgeText}>SQLite local</Text>
            </View>
          </View>
        </View>
      </View>

      {/* ÔöÇÔöÇ Search ÔöÇÔöÇ */}
      <View style={styles.searchBlock}>
        <SearchBar
          onChangeText={setQuery}
          onPressAssistant={openAssistant}
          onSubmitEditing={submitSearch}
          placeholder="Buscar evolu├º├úo, admiss├úo, c├ílculo..."
          value={query}
        />
      </View>

      {/* ÔöÇÔöÇ Quick access ÔöÇÔöÇ */}
      <SectionHeader title="Acesso r├ípido" caption="├üreas pr├íticas para consulta imediata." />
      <View style={styles.quickGrid}>
        {categories.map((category) => (
          <QuickAction
            accentColor={category.color}
            iconSource={getCategoryImageIcon(category.id)}
            key={category.id}
            label={category.icon}
            onPress={() => openCategory(category)}
            title={category.name}
          />
        ))}
      </View>

      {/* ÔöÇÔöÇ Recent (compact, max 3) ÔöÇÔöÇ */}
      {recentItems.length > 0 ? (
        <>
          <SectionHeader title="Recentes" />
          {recentItems.slice(0, 3).map((item) => (
            <Pressable
              key={item.id}
              onPress={() => openItem(item.id)}
              style={({ pressed }) => [
                styles.recentRow,
                pressed && styles.recentRowPressed
              ]}
            >
              <View
                style={[
                  styles.recentDot,
                  { backgroundColor: item.category_color ?? colors.primary }
                ]}
              />
              <View style={styles.recentText}>
                <Text numberOfLines={1} style={styles.recentTitle}>
                  {item.title}
                </Text>
                <Text numberOfLines={1} style={styles.recentCategory}>
                  {item.category_name ?? item.category_id}
                </Text>
              </View>
              <Ionicons color={colors.mutedStrong} name="chevron-forward" size={16} />
            </Pressable>
          ))}
        </>
      ) : null}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignItems: 'center',
    backgroundColor: '#09150E',
    borderColor: colors.success + '33',
    borderRadius: radius.md,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 7
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: spacing.md
  },
  badgeText: {
    color: colors.text,
    fontSize: 12,
    fontWeight: '700'
  },
  brandCaption: {
    color: colors.muted,
    fontSize: 13
  },
  brandTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '900'
  },
  greetingImageAbsolute: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
    resizeMode: 'cover'
  },
  eyebrow: {
    color: colors.accent,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.5
  },
  eyebrowRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 7,
    marginBottom: 6
  },
  greeting: {
    color: colors.text,
    fontSize: 34,
    fontWeight: '900',
    lineHeight: 40
  },
  greetingCard: {
    backgroundColor: '#0C1611',
    borderColor: colors.accent + '33',
    borderRadius: 14,
    borderWidth: 1.5,
    marginTop: spacing.md,
    minHeight: 240,
    overflow: 'hidden',
    paddingBottom: 24,
    paddingHorizontal: 20,
    paddingTop: 20,
    position: 'relative'
  },
  greetingContent: {
    maxWidth: '58%',
    zIndex: 2
  },
  greetingGreen: {
    color: colors.success
  },
  greetingSubtitle: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 20,
    marginTop: 8
  },
  headerCopy: {
    flex: 1,
    gap: 2
  },
  headerIcon: {
    borderRadius: 10,
    height: 48,
    width: 48
  },
  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    justifyContent: 'space-between'
  },
  recentCategory: {
    color: colors.muted,
    fontSize: 11,
    marginTop: 2
  },
  recentDot: {
    borderRadius: 5,
    height: 10,
    width: 10
  },
  recentRow: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.md,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 12,
    marginBottom: 8,
    paddingHorizontal: 14,
    paddingVertical: 12
  },
  recentRowPressed: {
    opacity: 0.78,
    transform: [{ scale: 0.99 }]
  },
  recentText: {
    flex: 1
  },
  recentTitle: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '700'
  },
  searchBlock: {
    marginTop: spacing.md
  },
  settingsButton: {
    alignItems: 'center',
    borderColor: colors.accent,
    borderRadius: radius.md,
    borderWidth: 1,
    height: 44,
    justifyContent: 'center',
    width: 44
  },
  statusDot: {
    backgroundColor: colors.success,
    borderRadius: 4,
    height: 7,
    width: 7
  },
  topBar: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: 4
  }
});
