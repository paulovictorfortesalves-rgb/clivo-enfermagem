import Ionicons from '@expo/vector-icons/Ionicons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StyleSheet } from 'react-native';

import { FavoritesScreen } from '../screens/FavoritesScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { AreasScreen } from '../screens/AreasScreen';
import { MoreScreen } from '../screens/MoreScreen';
import { SearchScreen } from '../screens/SearchScreen';
import { colors, fontSize, fontWeight, radius } from '../theme';
import { RootTabParamList } from './types';

const Tab = createBottomTabNavigator<RootTabParamList>();

type TabIconName = keyof typeof Ionicons.glyphMap;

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

export function MainTabsNavigator() {
  return (
    <Tab.Navigator
      initialRouteName="Início"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveBackgroundColor: 'transparent',
        tabBarActiveTintColor: colors.success,
        tabBarIconStyle: {
          marginBottom: 1
        },
        tabBarInactiveBackgroundColor: 'transparent',
        tabBarInactiveTintColor: colors.mutedStrong,
        tabBarHideOnKeyboard: true,
        tabBarIcon: ({ color, focused, size }) => {
          const icon = tabIcons[route.name];

          return (
            <Ionicons
              color={color}
              name={focused ? icon.active : icon.inactive}
              size={focused ? size + 2 : size}
            />
          );
        },
        tabBarItemStyle: {
          borderRadius: radius.md,
          marginHorizontal: 3,
          paddingTop: 5
        },
        tabBarLabelStyle: {
          fontSize: fontSize.xs,
          fontWeight: fontWeight.bold,
          paddingBottom: 1
        },
        tabBarStyle: {
          backgroundColor: colors.background,
          borderTopColor: colors.background,
          borderTopWidth: 1,
          elevation: 0,
          height: 72,
          paddingBottom: 10,
          paddingHorizontal: 8,
          paddingTop: 8,
          shadowColor: 'transparent',
          shadowOffset: {
            height: 0,
            width: 0
          },
          shadowOpacity: 0,
          shadowRadius: 0
        }
      })}
    >
      <Tab.Screen name="Início" component={HomeScreen} />
      <Tab.Screen name="Áreas" component={AreasScreen} />
      <Tab.Screen name="Buscar" component={SearchScreen} />
      <Tab.Screen name="Favoritos" component={FavoritesScreen} />
      <Tab.Screen name="Mais" component={MoreScreen} />
    </Tab.Navigator>
  );
}
