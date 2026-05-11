import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { AssistantScreen } from '../screens/AssistantScreen';
import { AiSettingsScreen } from '../screens/AiSettingsScreen';
import { CalculatorScreen } from '../screens/CalculatorScreen';
import { CategoryScreen } from '../screens/CategoryScreen';
import { ItemDetailScreen } from '../screens/ItemDetailScreen';
import { colors } from '../theme';
import { MainTabsNavigator } from './MainTabsNavigator';
import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="MainTabs"
      screenOptions={{
        animation: 'slide_from_right',
        contentStyle: {
          backgroundColor: colors.background
        },
        headerBackTitle: 'Voltar',
        headerStyle: {
          backgroundColor: colors.background
        },
        headerTintColor: colors.text,
        headerTitleStyle: {
          color: colors.text,
          fontSize: 16,
          fontWeight: '800'
        }
      }}
    >
      <Stack.Screen
        name="MainTabs"
        component={MainTabsNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Assistant"
        component={AssistantScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="AiSettings"
        component={AiSettingsScreen}
        options={{ title: 'Configurações de IA' }}
      />
      <Stack.Screen
        name="Category"
        component={CategoryScreen}
        options={{ title: 'Área' }}
      />
      <Stack.Screen
        name="ItemDetail"
        component={ItemDetailScreen}
        options={{ title: 'Detalhe' }}
      />
      <Stack.Screen
        name="Calculator"
        component={CalculatorScreen}
        options={{ title: 'Calculadora' }}
      />
    </Stack.Navigator>
  );
}
