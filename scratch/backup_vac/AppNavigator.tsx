import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { AiSettingsScreen } from '../screens/AiSettingsScreen';
import { CprTimerScreen } from '../screens/CprTimerScreen';
import { CalculatorScreen } from '../screens/CalculatorScreen';
import { CategoryScreen } from '../screens/CategoryScreen';
import { ItemDetailScreen } from '../screens/ItemDetailScreen';
import { SettingsScreen } from '../screens/SettingsScreen';
import { VaccinationAgeCalendarScreen } from '../screens/VaccinationAgeCalendarScreen';
import { VaccinationAllVaccinesScreen } from '../screens/VaccinationAllVaccinesScreen';
import { useAppTheme } from '../theme';
import { MainTabsNavigator } from './MainTabsNavigator';
import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function AppNavigator() {
  const { colors } = useAppTheme();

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
        name="CprTimer"
        component={CprTimerScreen}
        options={{ animation: 'slide_from_bottom', headerShown: false }}
      />
      <Stack.Screen
        name="AiSettings"
        component={AiSettingsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Settings"
        component={SettingsScreen}
        options={{ headerShown: false }}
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
      <Stack.Screen
        name="VaccinationAgeCalendar"
        component={VaccinationAgeCalendarScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="VaccinationAllVaccines"
        component={VaccinationAllVaccinesScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}
