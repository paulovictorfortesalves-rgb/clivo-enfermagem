import React, { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withDelay } from 'react-native-reanimated';

interface AnimatedListItemProps {
  index: number;
  children: React.ReactNode;
  style?: any;
}

export function AnimatedListItem({ index, children, style }: AnimatedListItemProps) {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(10);

  useEffect(() => {
    opacity.value = withDelay(
      Math.min(index * 40, 400),
      withTiming(1, { duration: 250 })
    );
    translateY.value = withDelay(
      Math.min(index * 40, 400),
      withTiming(0, { duration: 250 })
    );
  }, [index]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return <Animated.View style={[StyleSheet.flatten(style), animatedStyle]}>{children}</Animated.View>;
}
