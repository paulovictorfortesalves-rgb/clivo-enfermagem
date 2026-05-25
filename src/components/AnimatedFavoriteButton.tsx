import React, { useEffect, useRef } from 'react';
import { Pressable, PressableProps, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSequence,
  withTiming
} from 'react-native-reanimated';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface AnimatedFavoriteButtonProps extends PressableProps {
  favorite: boolean;
  children: React.ReactNode;
  style?: any;
}

export function AnimatedFavoriteButton({
  favorite,
  children,
  style,
  ...props
}: AnimatedFavoriteButtonProps) {
  const scale = useSharedValue(1);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (favorite) {
      scale.value = withSequence(
        withTiming(0.8, { duration: 80 }),
        withTiming(1.15, { duration: 100 }),
        withTiming(1.0, { duration: 100 })
      );
    }
  }, [favorite]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }]
  }));

  return (
    <AnimatedPressable {...props} style={[StyleSheet.flatten(style), animatedStyle] as any}>
      {children}
    </AnimatedPressable>
  );
}
