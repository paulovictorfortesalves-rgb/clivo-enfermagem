import {
  Image,
  StyleSheet,
  Text,
  View
} from 'react-native';
import type { ImageSourcePropType } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

import { colors, radius, spacing, typography } from '../theme';
import type { AppIconName } from '../services/iconService';

const appIcon = require('../../assets/logo/ico.png');

type IconThumbnailProps = {
  accentColor: string;
  iconName?: AppIconName;
  iconSource?: ImageSourcePropType;
  label?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  applyTintColor?: boolean;
};

export function IconThumbnail({
  accentColor,
  iconName,
  iconSource,
  label,
  size = 'md',
  applyTintColor = true
}: IconThumbnailProps) {
  const frameSize = thumbnailSizes[size];
  const markSize = markSizes[size];
  const vectorIconSize = vectorIconSizes[size];
  const displayLabel =
    iconSource || iconName ? undefined : label?.slice(0, 2).toUpperCase();

  return (
    <View
      style={[
        styles.frame,
        frameSize,
        {
          backgroundColor: withAlpha(accentColor, '16'),
          borderColor: withAlpha(accentColor, '80')
        }
      ]}
    >
      {iconSource ? (
        <Image
          accessibilityIgnoresInvertColors
          resizeMode="contain"
          source={iconSource}
          style={[
            styles.iconImage,
            frameSize,
            applyTintColor ? { tintColor: accentColor } : undefined
          ]}
        />
      ) : iconName ? (
        <Ionicons color={accentColor} name={iconName} size={vectorIconSize} />
      ) : (
        <>
          <Image
            accessibilityIgnoresInvertColors
            resizeMode="contain"
            source={appIcon}
            style={[styles.brandMark, markSize]}
          />
          <View style={[styles.innerGlow, { backgroundColor: withAlpha(accentColor, '1F') }]} />
        </>
      )}

      {displayLabel ? (
        <View
          style={[
            styles.labelBadge,
            {
              backgroundColor: colors.elevated,
              borderColor: withAlpha(accentColor, '66')
            }
          ]}
        >
          <Text style={[styles.labelText, { color: accentColor }]}>{displayLabel}</Text>
        </View>
      ) : null}
    </View>
  );
}

const thumbnailSizes = StyleSheet.create({
  lg: {
    height: 54,
    width: 54
  },
  md: {
    height: 44,
    width: 44
  },
  sm: {
    height: 38,
    width: 38
  },
  xs: {
    height: 32,
    width: 32
  }
});

const markSizes = StyleSheet.create({
  lg: {
    height: 34,
    width: 34
  },
  md: {
    height: 28,
    width: 28
  },
  sm: {
    height: 24,
    width: 24
  },
  xs: {
    height: 20,
    width: 20
  }
});

const vectorIconSizes = {
  lg: 29,
  md: 24,
  sm: 21,
  xs: 18
};

const styles = StyleSheet.create({
  brandMark: {
    opacity: 0.9,
    zIndex: 1
  },
  frame: {
    alignItems: 'center',
    borderRadius: radius.md,
    borderWidth: 1,
    justifyContent: 'center',
    overflow: 'hidden',
    position: 'relative'
  },
  innerGlow: {
    borderRadius: radius.sm,
    height: 24,
    left: spacing.xs,
    position: 'absolute',
    top: spacing.xs,
    width: 24
  },
  iconImage: {
    opacity: 1
  },
  labelBadge: {
    alignItems: 'center',
    borderRadius: radius.sm,
    borderWidth: 1,
    bottom: -1,
    minWidth: 24,
    paddingHorizontal: 5,
    paddingVertical: 1,
    position: 'absolute',
    right: -1,
    zIndex: 2
  },
  labelText: {
    ...typography.caption,
    fontSize: 9,
    fontWeight: '900',
    lineHeight: 12
  }
});

function withAlpha(color: string, alpha: string) {
  if (/^#[0-9A-Fa-f]{6}$/.test(color)) {
    return `${color}${alpha}`;
  }

  return color;
}
