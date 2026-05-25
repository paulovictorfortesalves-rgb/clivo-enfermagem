import {
  createContext,
  PropsWithChildren,
  useContext,
  useEffect,
  useMemo,
  useState
} from 'react';
import { Appearance, ColorSchemeName } from 'react-native';
import * as SecureStore from 'expo-secure-store';

import {
  AppTheme,
  AppThemeColors,
  darkTheme,
  lightTheme,
  ThemePreference
} from './theme';

export const THEME_PREFERENCE_KEY = 'clivo_theme_preference';

type AppThemeContextValue = {
  colors: AppThemeColors;
  isDark: boolean;
  preference: ThemePreference;
  setThemePreference: (preference: ThemePreference) => Promise<void>;
  theme: AppTheme;
};

const AppThemeContext = createContext<AppThemeContextValue | null>(null);

export function ThemeProvider({ children }: PropsWithChildren) {
  const [preference, setPreference] = useState<ThemePreference>('light');
  const [systemScheme, setSystemScheme] = useState<ColorSchemeName>(
    Appearance.getColorScheme() ?? 'light'
  );

  useEffect(() => {
    let active = true;

    SecureStore.getItemAsync(THEME_PREFERENCE_KEY)
      .then((savedPreference) => {
        if (!active) {
          return;
        }

        if (
          savedPreference === 'light' ||
          savedPreference === 'dark' ||
          savedPreference === 'system'
        ) {
          setPreference(savedPreference);
        }
      })
      .catch(() => undefined);

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const subscription = Appearance.addChangeListener(({ colorScheme }) => {
      setSystemScheme(colorScheme ?? 'light');
    });

    return () => subscription.remove();
  }, []);

  const theme = useMemo(() => {
    const resolvedMode =
      preference === 'system'
        ? systemScheme === 'dark'
          ? 'dark'
          : 'light'
        : preference;

    return resolvedMode === 'dark' ? darkTheme : lightTheme;
  }, [preference, systemScheme]);

  const value = useMemo<AppThemeContextValue>(
    () => ({
      colors: theme.colors,
      isDark: theme.mode === 'dark',
      preference,
      setThemePreference: async (nextPreference: ThemePreference) => {
        setPreference(nextPreference);
        await SecureStore.setItemAsync(THEME_PREFERENCE_KEY, nextPreference);
      },
      theme
    }),
    [preference, theme]
  );

  return (
    <AppThemeContext.Provider value={value}>
      {children}
    </AppThemeContext.Provider>
  );
}

export function useAppTheme() {
  const value = useContext(AppThemeContext);

  if (!value) {
    throw new Error('useAppTheme must be used inside ThemeProvider');
  }

  return value;
}
