import React, { useEffect } from 'react';
import { Pressable, PressableProps, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolateColor
} from 'react-native-reanimated';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface AnimatedFilterChipProps extends PressableProps {
  active: boolean;
  activeBg: string;
  inactiveBg: string;
  activeBorder: string;
  inactiveBorder: string;
  children: React.ReactNode;
  style?: any;
}

export function AnimatedFilterChip({
  active,
  activeBg,
  inactiveBg,
  activeBorder,
  inactiveBorder,
  children,
  style,
  ...props
}: AnimatedFilterChipProps) {
  const activeVal = useSharedValue(active ? 1 : 0);

  useEffect(() => {
    activeVal.value = withTiming(active ? 1 : 0, { duration: 180 });
  }, [active]);

  const animatedStyle = useAnimatedStyle(() => {
    const scale = 1 + activeVal.value * 0.03;
    const backgroundColor = interpolateColor(
      activeVal.value,
      [0, 1],
      [inactiveBg, activeBg]
    );
    const borderColor = interpolateColor(
      activeVal.value,
      [0, 1],
      [inactiveBorder, activeBorder]
    );

    return {
      transform: [{ scale }],
      backgroundColor,
      borderColor
    };
  });

  return (
    <AnimatedPressable {...props} style={[StyleSheet.flatten(style), animatedStyle] as any}>
      {children}
    </AnimatedPressable>
  );
}
