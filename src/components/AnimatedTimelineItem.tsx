import React, { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  LinearTransition,
  FadeInUp,
  FadeOutUp
} from 'react-native-reanimated';

interface AnimatedTimelineItemProps {
  index: number;
  isExpanded: boolean;
  children: React.ReactNode;
  header: React.ReactNode;
  chips: React.ReactNode;
  notes?: React.ReactNode;
  style?: any;
  nodeComponent: React.ReactNode;
  isLast: boolean;
  styles: any;
}

export function AnimatedTimelineItem({
  index,
  isExpanded,
  children,
  header,
  chips,
  notes,
  style,
  nodeComponent,
  isLast,
  styles
}: AnimatedTimelineItemProps) {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(12);

  useEffect(() => {
    opacity.value = withDelay(
      Math.min(index * 45, 450),
      withTiming(1, { duration: 250 })
    );
    translateY.value = withDelay(
      Math.min(index * 45, 450),
      withTiming(0, { duration: 250 })
    );
  }, [index]);

  const entranceStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }]
  }));

  return (
    <Animated.View style={[styles.timelineItemRow, entranceStyle]}>
      {nodeComponent}

      <View style={[styles.ageCard, isLast && { marginBottom: 40 }, style]}>
        {header}
        {chips}
        {notes}

        {isExpanded && (
          <Animated.View
            entering={FadeInUp.duration(180)}
            exiting={FadeOutUp.duration(150)}
            layout={LinearTransition}
          >
            {children}
          </Animated.View>
        )}
      </View>
    </Animated.View>
  );
}
