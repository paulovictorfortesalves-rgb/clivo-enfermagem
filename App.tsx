import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

import { initializeDatabase } from './src/database';
import { AppNavigator } from './src/navigation/AppNavigator';
import { colors, typography } from './src/theme';

const navigationTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: colors.background,
    card: colors.surface,
    border: colors.border,
    primary: colors.primary,
    text: colors.text
  }
};

export default function App() {
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    initializeDatabase()
      .then(() => setReady(true))
      .catch((databaseError: unknown) => {
        setError(
          databaseError instanceof Error
            ? databaseError.message
            : 'Não foi possível iniciar o banco local.'
        );
      });
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <NavigationContainer theme={navigationTheme}>
        {ready ? <AppNavigator /> : <LoadingState error={error} />}
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

function LoadingState({ error }: { error: string | null }) {
  return (
    <View style={styles.loadingContainer}>
      <Text style={styles.loadingTitle}>Clivo Enfermagem</Text>
      <Text style={styles.loadingText}>
        {error ?? 'Preparando consulta offline...'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    alignItems: 'center',
    backgroundColor: colors.background,
    flex: 1,
    justifyContent: 'center',
    padding: 24
  },
  loadingText: {
    ...typography.body,
    color: colors.muted,
    marginTop: 8,
    textAlign: 'center'
  },
  loadingTitle: {
    ...typography.screenTitle,
    color: colors.text,
    fontSize: 24
  }
});
