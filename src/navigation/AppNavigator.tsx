import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { AiSettingsScreen } from '../screens/AiSettingsScreen';
import { CprTimerScreen } from '../screens/CprTimerScreen';
import { CalculatorScreen } from '../screens/CalculatorScreen';
import { CategoryScreen } from '../screens/CategoryScreen';
import { ItemDetailScreen } from '../screens/ItemDetailScreen';
import { SettingsScreen } from '../screens/SettingsScreen';
import { VaccinationCalendarScreen } from '../screens/VaccinationCalendarScreen';
import { VaccinationAllVaccinesScreen } from '../screens/VaccinationAllVaccinesScreen';
import { ExamsListScreen } from '../screens/ExamsListScreen';
import { ExamDetailScreen } from '../screens/ExamDetailScreen';
import { CriticalValuesScreen } from '../screens/CriticalValuesScreen';
import { DiagnosisListScreen } from '../screens/DiagnosisListScreen';
import { DiagnosisDetailScreen } from '../screens/DiagnosisDetailScreen';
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
        name="VaccinationCalendar"
        component={VaccinationCalendarScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="VaccinationAllVaccines"
        component={VaccinationAllVaccinesScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ExamsList"
        component={ExamsListScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ExamDetail"
        component={ExamDetailScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="CriticalValues"
        component={CriticalValuesScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="DiagnosisList"
        component={DiagnosisListScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="DiagnosisDetail"
        component={DiagnosisDetailScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}
