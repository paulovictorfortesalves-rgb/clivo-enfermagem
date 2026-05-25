import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import {
  NavigationContainer,
  DarkTheme as NavigationDarkTheme,
  DefaultTheme as NavigationDefaultTheme
} from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

import { TestTermsModal } from './src/components/legal/TestTermsModal';
import { initializeDatabase } from './src/database';
import {
  getTestTermsAcceptance,
  saveTestTermsAcceptance
} from './src/legal/testTermsAcceptance';
import { AppNavigator } from './src/navigation/AppNavigator';
import { ThemeProvider, typography, useAppTheme } from './src/theme';
import { AirmedysProvider } from './src/contexts/AirmedysContext';
import { GlobalAirmedysWidget } from './src/components/home/GlobalAirmedysWidget';

console.log('[App.tsx] File loaded and evaluated');

export default function App() {
  console.log('[App] Rendering Root App Component');
  return (
    <GestureHandlerRootView style={styles.rootView}>
      <SafeAreaProvider>
        <ThemeProvider>
          <AirmedysProvider>
            <AppContent />
          </AirmedysProvider>
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

function AppContent() {
  console.log('[AppContent] Rendering AppContent Component');
  const { colors, isDark } = useAppTheme();
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [termsAccepted, setTermsAccepted] = useState<boolean | null>(null);
  const baseNavigationTheme = isDark ? NavigationDarkTheme : NavigationDefaultTheme;
  const navigationTheme = {
    ...baseNavigationTheme,
    colors: {
      ...baseNavigationTheme.colors,
      background: colors.background,
      border: colors.border,
      card: colors.surface,
      primary: colors.primary,
      text: colors.text
    }
  };

  useEffect(() => {
    console.log('[AppContent] useEffect initializeDatabase starting');
    initializeDatabase()
      .then(() => {
        console.log('[AppContent] initializeDatabase resolved successfully');
        setReady(true);
      })
      .catch((databaseError: unknown) => {
        const errMsg = databaseError instanceof Error
            ? databaseError.message
            : 'Não foi possível iniciar o banco local.';
        console.error('[AppContent] initializeDatabase failed:', errMsg);
        setError(errMsg);
      });
  }, []);

  useEffect(() => {
    getTestTermsAcceptance()
      .then((acceptance) => setTermsAccepted(Boolean(acceptance)))
      .catch(() => setTermsAccepted(false));
  }, []);

  async function handleAcceptTerms() {
    try {
      await saveTestTermsAcceptance();
    } finally {
      setTermsAccepted(true);
    }
  }

  return (
    <>
      <StatusBar
        backgroundColor={colors.background}
        style={isDark ? 'light' : 'dark'}
      />
      <NavigationContainer theme={navigationTheme}>
        {ready ? <AppNavigator /> : <LoadingState error={error} />}
      </NavigationContainer>
      
      {/* Global Airmedys Widget that overlays everything */}
      {ready ? <GlobalAirmedysWidget /> : null}

      <TestTermsModal
        onAccept={handleAcceptTerms}
        visible={ready && termsAccepted === false}
      />
    </>
  );
}

function LoadingState({ error }: { error: string | null }) {
  const { colors } = useAppTheme();

  return (
    <View style={[styles.loadingContainer, { backgroundColor: colors.background }]}>
      <Text style={[styles.loadingTitle, { color: colors.text }]}>
        Clivo Enfermagem
      </Text>
      <Text style={[styles.loadingText, { color: colors.muted }]}>
        {error ?? 'Preparando consulta offline...'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  rootView: {
    flex: 1
  },
  loadingContainer: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    padding: 24
  },
  loadingText: {
    ...typography.body,
    marginTop: 8,
    textAlign: 'center'
  },
  loadingTitle: {
    ...typography.screenTitle,
    fontSize: 24
  }
});
