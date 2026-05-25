import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

import { AnimatedPressableCard } from './AnimatedPressableCard';
import { AnimatedFavoriteButton } from './AnimatedFavoriteButton';
import {
  sharedStyles,
  spacing,
  typography,
  useAppTheme,
  type AppThemeColors
} from '../theme';
import { getAreaVisualFromItem } from '../theme/lightTheme';
import { ClinicalItem } from '../types/content';
import { areaIcons } from '../assets/icons/areas/areaIcons';

type ItemCardProps = {
  item: ClinicalItem;
  favorite?: boolean;
  favoriteActionLabel?: string;
  onPress?: (itemId: string) => void;
  onToggleFavorite?: (itemId: string) => void;
};

export function ItemCard({
  item,
  favorite,
  favoriteActionLabel,
  onPress,
  onToggleFavorite
}: ItemCardProps) {
  const { colors, isDark, theme } = useAppTheme();
  const tags = item.tags.split(',').slice(0, 3);
  const favoriteLabel = favoriteActionLabel ?? (favorite ? 'Salvo' : 'Salvar');
  const visual = getAreaVisualFromItem(item, theme.mode);
  const accentColor = visual.categoryColor;
  const styles = getStyles(colors);

  return (
    <AnimatedPressableCard
      disabled={!onPress}
      onPress={() => onPress?.(item.id)}
      style={[
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          shadowOpacity: isDark ? 0 : 0.05
        }
      ]}
    >
      <View style={styles.header}>
        <View style={styles.metaCluster}>
          <View style={[styles.iconBox, { backgroundColor: visual.iconBg }]}>
            {areaIcons[item.category_id] ? (
              <Image
                source={areaIcons[item.category_id]}
                style={{ width: 26, height: 26 }}
                resizeMode="contain"
              />
            ) : (
              <Ionicons color={visual.iconColor} name={visual.icon} size={23} />
            )}
          </View>
          <View style={styles.metaTextBlock}>
            <Text style={[styles.category, { color: accentColor }]}>
              {item.category_name ?? item.category_id}
            </Text>
            <View
              style={[
                styles.typePill,
                { backgroundColor: colors.surface, borderColor: colors.border }
              ]}
            >
              <Text style={[styles.typeText, { color: colors.textSecondary }]}>
                {item.type}
              </Text>
            </View>
          </View>
        </View>

        {onToggleFavorite ? (
          <AnimatedFavoriteButton
            favorite={!!favorite}
            hitSlop={8}
            onPress={() => onToggleFavorite(item.id)}
            style={[
              styles.favoriteButton,
              favorite
                ? { backgroundColor: colors.primary, borderColor: colors.primary }
                : { backgroundColor: colors.surface, borderColor: colors.border }
            ]}
          >
            <Ionicons
              color={favorite ? '#FFFFFF' : colors.primary}
              name={favorite ? 'star' : 'star-outline'}
              size={14}
            />
            <Text
              style={[
                styles.favoriteText,
                { color: colors.primary },
                favorite && styles.favoriteTextActive
              ]}
            >
              {favoriteLabel}
            </Text>
          </AnimatedFavoriteButton>
        ) : null}
      </View>

      <Text style={[styles.title, { color: colors.text }]}>{item.title}</Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
        {item.subtitle}
      </Text>
      <Text numberOfLines={3} style={[styles.body, { color: colors.textSecondary }]}>
        {item.content}
      </Text>

      <View style={styles.tagRow}>
        {tags.map((tag) => (
          <View
            key={tag}
            style={[
              styles.tag,
              { backgroundColor: colors.surface, borderColor: colors.border }
            ]}
          >
            <Text style={[styles.tagText, { color: colors.textSecondary }]}>
              {tag.trim()}
            </Text>
          </View>
        ))}
      </View>
    </AnimatedPressableCard>
  );
}

const getStyles = (colors: AppThemeColors) => StyleSheet.create({
  body: {
    ...typography.body,
    color: colors.textSecondary,
    fontSize: 13,
    lineHeight: 19,
    marginTop: spacing.sm
  },
  card: {
    ...sharedStyles.card,
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 18,
    borderWidth: 1,
    marginBottom: spacing.md,
    overflow: 'hidden',
    padding: spacing.md
  },
  category: {
    ...typography.caption,
    fontSize: 11,
    textTransform: 'uppercase'
  },
  favoriteButton: {
    alignItems: 'center',
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 5,
    minHeight: 32,
    paddingHorizontal: 10,
    paddingVertical: 6
  },
  favoriteButtonActive: {
    backgroundColor: colors.teal,
    borderColor: colors.teal
  },
  favoriteButtonIdle: {
    backgroundColor: colors.background,
    borderColor: colors.border
  },
  favoriteText: {
    ...typography.button,
    color: colors.teal
  },
  favoriteTextActive: {
    ...typography.button,
    color: '#FFFFFF'
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  metaCluster: {
    alignItems: 'center',
    flex: 1,
    flexDirection: 'row',
    gap: spacing.sm,
    paddingRight: spacing.sm
  },
  metaTextBlock: {
    flex: 1,
    gap: 4
  },
  iconBox: {
    alignItems: 'center',
    borderRadius: 14,
    height: 44,
    justifyContent: 'center',
    width: 44
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    fontSize: 13,
    marginTop: 4
  },
  tag: {
    backgroundColor: colors.background,
    borderColor: colors.border,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 5
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: spacing.md
  },
  tagText: {
    ...typography.caption,
    color: colors.textSecondary
  },
  title: {
    ...typography.cardTitle,
    color: colors.text,
    fontSize: 17,
    marginTop: spacing.md
  },
  typePill: {
    alignSelf: 'flex-start',
    backgroundColor: colors.background,
    borderColor: colors.border,
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 7,
    paddingVertical: 3
  },
  typeText: {
    ...typography.caption,
    color: colors.textSecondary,
    textTransform: 'uppercase'
  }
});

