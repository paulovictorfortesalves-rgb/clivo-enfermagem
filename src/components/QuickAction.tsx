import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { ImageSourcePropType } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

import { colors, radius, spacing, typography } from '../theme';
import { IconThumbnail } from './IconThumbnail';

type QuickActionProps = {
  label: string;
  title: string;
  description?: string;
  accentColor?: string;
  iconSource?: ImageSourcePropType;
  onPress: () => void;
};

export function QuickAction({
  accentColor = colors.primary,
  iconSource,
  label,
  title,
  onPress
}: QuickActionProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { borderColor: accentColor + '44' },
        pressed && styles.cardPressed
      ]}
    >
      <View style={[styles.accentBorder, { backgroundColor: accentColor }]} />
      <IconThumbnail
        accentColor={accentColor}
        iconSource={iconSource}
        label={label}
        size="sm"
      />
      <Text numberOfLines={1} style={styles.title}>{title}</Text>
      <Ionicons color={colors.mutedStrong} name="chevron-forward" size={16} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  accentBorder: {
    borderRadius: 2,
    bottom: 10,
    left: 0,
    position: 'absolute',
    top: 10,
    width: 3
  },
  card: {
    alignItems: 'center',
    backgroundColor: '#11141A',
    borderRadius: radius.md,
    borderWidth: 1,
    flexDirection: 'row',
    gap: spacing.sm,
    height: 58,
    overflow: 'hidden',
    paddingHorizontal: 14,
    paddingLeft: 16,
    position: 'relative',
    width: '48%'
  },
  cardPressed: {
    opacity: 0.82,
    transform: [{ scale: 0.97 }]
  },
  title: {
    color: colors.text,
    flex: 1,
    fontSize: 14,
    fontWeight: '700'
  }
});
