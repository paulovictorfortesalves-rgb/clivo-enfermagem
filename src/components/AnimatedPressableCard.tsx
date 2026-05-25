import { Pressable, PressableProps, StyleSheet } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface AnimatedPressableCardProps extends PressableProps {
  children: React.ReactNode;
  style?: any;
}

export function AnimatedPressableCard({ children, style, ...props }: AnimatedPressableCardProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = (e: any) => {
    scale.value = withTiming(0.97, { duration: 120 });
    props.onPressIn?.(e);
  };

  const handlePressOut = (e: any) => {
    scale.value = withTiming(1.0, { duration: 150 });
    props.onPressOut?.(e);
  };

  return (
    <AnimatedPressable
      {...props}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[StyleSheet.flatten(style), animatedStyle] as any}
    >
      {children}
    </AnimatedPressable>
  );
}
