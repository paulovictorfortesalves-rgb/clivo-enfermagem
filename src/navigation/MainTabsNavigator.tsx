import React, { useEffect } from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';
import {
  BottomTabBarProps,
  createBottomTabNavigator
} from '@react-navigation/bottom-tabs';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { useSharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated';

import { FavoritesScreen } from '../screens/FavoritesScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { AreasScreen } from '../screens/AreasScreen';
import { MoreScreen } from '../screens/MoreScreen';
import { SearchScreen } from '../screens/SearchScreen';
import { useAppTheme } from '../theme';
import { RootTabParamList } from './types';

const AnimatedIonicons = Animated.createAnimatedComponent(Ionicons);
const AnimatedText = Animated.createAnimatedComponent(Text);

const Tab = createBottomTabNavigator<RootTabParamList>();

type TabIconName = keyof typeof Ionicons.glyphMap;

const ACTIVE_COLOR = '#14B8A6';
const INACTIVE_COLOR = '#94A3B8';
const VISIBLE_TABS: Array<keyof RootTabParamList> = [
  'Início',
  'Buscar',
  'Favoritos',
  'Mais'
];

const tabIcons: Record<
  keyof RootTabParamList,
  {
    active: TabIconName;
    inactive: TabIconName;
  }
> = {
  Início: {
    active: 'home',
    inactive: 'home-outline'
  },
  Áreas: {
    active: 'grid',
    inactive: 'grid-outline'
  },
  Buscar: {
    active: 'search',
    inactive: 'search-outline'
  },
  Favoritos: {
    active: 'star',
    inactive: 'star-outline'
  },
  Mais: {
    active: 'ellipsis-horizontal',
    inactive: 'ellipsis-horizontal-outline'
  }
};

function AnimatedTabItem({
  isFocused,
  onPress,
  accessibilityLabel,
  name,
  icon,
  colors,
  styles
}: {
  isFocused: boolean;
  onPress: () => void;
  accessibilityLabel?: string;
  name: string;
  icon: { active: TabIconName; inactive: TabIconName };
  colors: any;
  styles: any;
}) {
  const activeVal = useSharedValue(isFocused ? 1 : 0);

  useEffect(() => {
    activeVal.value = withTiming(isFocused ? 1 : 0, { duration: 150 });
  }, [isFocused]);

  const animatedIconStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 1 + activeVal.value * 0.08 }]
  }));

  const animatedLabelStyle = useAnimatedStyle(() => ({
    opacity: 0.75 + activeVal.value * 0.25
  }));

  const activeColor = colors.primary;
  const inactiveColor = colors.muted;

  return (
    <Pressable
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="button"
      accessibilityState={isFocused ? { selected: true } : {}}
      onPress={onPress}
      style={styles.tabItem}
    >
      <AnimatedIonicons
        color={isFocused ? activeColor : inactiveColor}
        name={isFocused ? icon.active : icon.inactive}
        size={name === 'Mais' ? 27 : 26}
        style={animatedIconStyle}
      />
      <AnimatedText
        style={[
          styles.tabLabel,
          { color: isFocused ? activeColor : inactiveColor },
          animatedLabelStyle
        ]}
      >
        {name}
      </AnimatedText>
      <View style={[styles.activeDot, !isFocused && styles.inactiveDot]} />
    </Pressable>
  );
}

function AnimatedEmergencyButton({
  onPress,
  colors,
  styles
}: {
  onPress: () => void;
  colors: any;
  styles: any;
}) {
  const glowVal = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => {
    const shadowRadius = 12 + glowVal.value * 8;
    const scale = 1 - glowVal.value * 0.04;
    const shadowColor = colors.danger ?? '#EF4444';
    
    return {
      transform: [{ scale }],
      shadowRadius,
      shadowColor
    };
  });

  return (
    <Pressable
      accessibilityLabel="Abrir Modo Emergência"
      accessibilityRole="button"
      onPress={onPress}
      onPressIn={() => {
        glowVal.value = withTiming(1, { duration: 100 });
      }}
      onPressOut={() => {
        glowVal.value = withTiming(0, { duration: 150 });
      }}
    >
      <Animated.View style={[styles.plusButton, animatedStyle]}>
        <Ionicons color="#FFFFFF" name="pulse" size={34} />
      </Animated.View>
    </Pressable>
  );
}

function FloatingTabBar({ descriptors, navigation, state }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const { colors, isDark } = useAppTheme();
  const visibleRoutes = state.routes.filter((route) =>
    VISIBLE_TABS.includes(route.name as keyof RootTabParamList)
  );
  const leftRoutes = visibleRoutes.slice(0, 2);
  const rightRoutes = visibleRoutes.slice(2);

  function openEmergencyMode() {
    navigation.getParent()?.navigate('CprTimer');
  }

  function renderTab(route: (typeof visibleRoutes)[number]) {
    const descriptor = descriptors[route.key];
    const isFocused = state.routes[state.index]?.key === route.key;
    const icon = tabIcons[route.name as keyof RootTabParamList];

    function handlePress() {
      const event = navigation.emit({
        canPreventDefault: true,
        target: route.key,
        type: 'tabPress'
      });

      if (!isFocused && !event.defaultPrevented) {
        navigation.navigate(route.name, route.params);
      }
    }

    return (
      <AnimatedTabItem
        accessibilityLabel={descriptor.options.tabBarAccessibilityLabel}
        colors={colors}
        icon={icon}
        isFocused={isFocused}
        key={route.key}
        name={route.name}
        onPress={handlePress}
        styles={styles}
      />
    );
  }

  return (
    <View
      pointerEvents="box-none"
      style={[styles.tabBarRoot, { bottom: insets.bottom + 10 }]}
    >
      <View
        style={[
          styles.bottomBarContainer,
          {
            backgroundColor: isDark ? colors.card : '#FFFFFF',
            borderColor: isDark ? colors.border : '#E5E7EB',
            shadowOpacity: isDark ? 0.14 : 0.1
          }
        ]}
      >
        {leftRoutes.map(renderTab)}
        <AnimatedEmergencyButton
          colors={colors}
          onPress={openEmergencyMode}
          styles={styles}
        />
        {rightRoutes.map(renderTab)}
      </View>
    </View>
  );
}

export function MainTabsNavigator() {
  return (
    <Tab.Navigator
      initialRouteName="Início"
      screenOptions={{
        headerShown: false,
        tabBarHideOnKeyboard: true
      }}
      tabBar={(props) => <FloatingTabBar {...props} />}
    >
      <Tab.Screen name="Início" component={HomeScreen} />
      <Tab.Screen name="Áreas" component={AreasScreen} />
      <Tab.Screen name="Buscar" component={SearchScreen} />
      <Tab.Screen name="Favoritos" component={FavoritesScreen} />
      <Tab.Screen name="Mais" component={MoreScreen} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  activeDot: {
    backgroundColor: ACTIVE_COLOR,
    borderRadius: 2.5,
    height: 5,
    marginTop: 4,
    width: 5
  },
  bottomBarContainer: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderColor: '#E5E7EB',
    borderRadius: 32,
    borderWidth: 1,
    elevation: 8,
    flexDirection: 'row',
    height: 78,
    justifyContent: 'space-around',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 14
  },
  inactiveDot: {
    opacity: 0
  },
  plusButton: {
    alignItems: 'center',
    backgroundColor: '#EF4444',
    borderRadius: 32,
    elevation: 8,
    height: 64,
    justifyContent: 'center',
    marginTop: -22,
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    width: 64
  },
  plusButtonPressed: {
    opacity: 0.88,
    transform: [{ scale: 0.96 }]
  },
  tabBarRoot: {
    left: 20,
    position: 'absolute',
    right: 20
  },
  tabItem: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center'
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: '700',
    marginTop: 4
  }
});
