import React from 'react';
import { Pressable, StyleSheet, TextInput, TextInputProps, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, interpolateColor } from 'react-native-reanimated';

import { fontSize, sharedStyles, spacing, useAppTheme, type AppThemeColors } from '../theme';
import { lightShadow, darkShadow } from '../theme/lightTheme';

const AnimatedView = Animated.createAnimatedComponent(View);

type SearchBarProps = TextInputProps & {
  compact?: boolean;
  onPressAssistant?: () => void;
  activeColor?: string;
};

export function SearchBar({ compact, onPressAssistant, activeColor, style, onFocus, onBlur, ...props }: SearchBarProps) {
  const { colors, isDark } = useAppTheme();
  const styles = getStyles(colors, isDark);
  const focusVal = useSharedValue(0);

  const focusColor = activeColor ?? colors.primary;

  const animatedWrapperStyle = useAnimatedStyle(() => {
    const borderColor = interpolateColor(
      focusVal.value,
      [0, 1],
      [colors.border, focusColor]
    );

    const backgroundColor = interpolateColor(
      focusVal.value,
      [0, 1],
      [colors.card, isDark ? '#243044' : '#F8FAFC']
    );

    return {
      borderColor,
      backgroundColor
    };
  });

  const animatedIconStyle = useAnimatedStyle(() => {
    const opacity = 0.5 + focusVal.value * 0.5;
    return {
      opacity
    };
  });

  const handleFocus = (e: any) => {
    focusVal.value = withTiming(1, { duration: 180 });
    onFocus?.(e);
  };

  const handleBlur = (e: any) => {
    focusVal.value = withTiming(0, { duration: 180 });
    onBlur?.(e);
  };

  return (
    <AnimatedView
      style={[
        styles.wrapper,
        animatedWrapperStyle,
        {
          shadowOpacity: isDark ? 0 : 0.05
        },
        compact && styles.compact
      ]}
    >
      <AnimatedView style={[styles.iconWrap, animatedIconStyle]}>
        <Ionicons color={focusColor} name="search-outline" size={20} />
      </AnimatedView>
      <TextInput
        {...props}
        onFocus={handleFocus}
        onBlur={handleBlur}
        placeholderTextColor={colors.muted}
        returnKeyType="search"
        style={[
          sharedStyles.inputText,
          styles.input,
          { color: colors.text },
          compact && styles.compactInput,
          style
        ]}
      />
      {onPressAssistant ? (
        <Pressable
          accessibilityLabel="Assistente"
          hitSlop={4}
          onPress={onPressAssistant}
          style={styles.assistantButton}
        >
          <Ionicons color="#FFFFFF" name="sparkles" size={18} />
        </Pressable>
      ) : null}
    </AnimatedView>
  );
}

const getStyles = (colors: AppThemeColors, isDark: boolean) => StyleSheet.create({
  assistantButton: {
    alignItems: 'center',
    backgroundColor: colors.teal,
    borderRadius: 18,
    height: 36,
    justifyContent: 'center',
    marginRight: spacing.sm,
    width: 36
  },
  compact: {
    minHeight: 50
  },
  compactInput: {
    fontSize: fontSize.base
  },
  iconWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: spacing.md,
    width: 48
  },
  input: {
    flex: 1,
    paddingLeft: spacing.sm,
    paddingVertical: 0
  },
  wrapper: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 20,
    borderWidth: 1,
    flexDirection: 'row',
    minHeight: 56,
    ...(isDark ? darkShadow : lightShadow)
  }
});

