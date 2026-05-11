import { Pressable, StyleSheet, Text, View } from 'react-native';

import {
  colors,
  radius,
  sharedStyles,
  spacing,
  typography
} from '../theme';
import { getCategoryImageIcon, getContentTypeImageIcon } from '../services/iconService';
import { ClinicalItem } from '../types/content';
import { IconThumbnail } from './IconThumbnail';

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
  const tags = item.tags.split(',').slice(0, 3);
  const favoriteLabel = favoriteActionLabel ?? (favorite ? 'Salvo' : 'Salvar');
  const accentColor = item.category_color ?? colors.primary;
  const categoryLabel = getInitials(item.category_name ?? item.category_id);
  const iconSource =
    getCategoryImageIcon(item.category_id) ?? getContentTypeImageIcon(item.type);

  return (
    <Pressable
      disabled={!onPress}
      onPress={() => onPress?.(item.id)}
      style={[sharedStyles.card, styles.card, { borderColor: accentColor }]}
    >
      <View style={[styles.accentRail, { backgroundColor: accentColor }]} />
      <View style={styles.header}>
        <View style={styles.metaCluster}>
          <IconThumbnail
            accentColor={accentColor}
            iconSource={iconSource}
            label={categoryLabel}
            size="md"
          />
          <View style={styles.metaTextBlock}>
            <Text style={[styles.category, { color: accentColor }]}>
              {item.category_name ?? item.category_id}
            </Text>
            <View style={styles.typePill}>
              <Text style={styles.typeText}>{item.type}</Text>
            </View>
          </View>
        </View>

        {onToggleFavorite ? (
          <Pressable
            hitSlop={8}
            onPress={() => onToggleFavorite(item.id)}
            style={[
              styles.favoriteButton,
              favorite ? sharedStyles.primaryButton : sharedStyles.secondaryButton
            ]}
          >
            <Text
              style={[
                styles.favoriteText,
                favorite && styles.favoriteTextActive
              ]}
            >
              {favoriteLabel}
            </Text>
          </Pressable>
        ) : null}
      </View>

      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.subtitle}>{item.subtitle}</Text>
      <Text numberOfLines={3} style={styles.body}>
        {item.content}
      </Text>

      <View style={styles.tagRow}>
        {tags.map((tag) => (
          <View key={tag} style={styles.tag}>
            <Text style={styles.tagText}>{tag.trim()}</Text>
          </View>
        ))}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  accentRail: {
    borderBottomRightRadius: radius.sm,
    borderTopRightRadius: radius.sm,
    bottom: spacing.md,
    left: 0,
    opacity: 0.78,
    position: 'absolute',
    top: spacing.md,
    width: 3
  },
  body: {
    ...typography.body,
    color: colors.muted,
    fontSize: 13,
    lineHeight: 19,
    marginTop: spacing.sm
  },
  card: {
    backgroundColor: colors.elevated,
    borderWidth: 1,
    elevation: 2,
    marginBottom: spacing.md,
    overflow: 'hidden',
    padding: spacing.lg,
    shadowColor: colors.primary,
    shadowOffset: {
      height: 6,
      width: 0
    },
    shadowOpacity: 0.07,
    shadowRadius: 14
  },
  category: {
    ...typography.caption,
    fontSize: 11,
    textTransform: 'uppercase'
  },
  favoriteButton: {
    minHeight: 32,
    paddingHorizontal: 10,
    paddingVertical: 6
  },
  favoriteText: {
    ...typography.button,
    color: colors.text
  },
  favoriteTextActive: {
    ...typography.button,
    color: colors.background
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
  subtitle: {
    ...typography.body,
    color: colors.muted,
    fontSize: 13,
    marginTop: 4
  },
  tag: {
    backgroundColor: colors.subtle,
    borderColor: colors.border,
    borderRadius: radius.sm,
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
    color: colors.textSoft
  },
  title: {
    ...typography.cardTitle,
    color: colors.text,
    fontSize: 17,
    marginTop: spacing.md
  },
  typePill: {
    alignSelf: 'flex-start',
    backgroundColor: colors.subtle,
    borderColor: colors.borderStrong,
    borderRadius: radius.sm,
    borderWidth: 1,
    paddingHorizontal: 7,
    paddingVertical: 3
  },
  typeText: {
    ...typography.caption,
    color: colors.primaryMuted,
    textTransform: 'uppercase'
  }
});

function getInitials(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .split(/[\s_-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join('');
}
