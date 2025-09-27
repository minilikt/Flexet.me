import React, { createContext, useContext, useEffect, useState } from 'react';
import { Appearance } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { setAndroidNavigationBar } from './android-navigation-bar';

type Theme = 'light' | 'dark' | 'system';

interface ThemeContextType {
  theme: Theme;
  actualTheme: 'light' | 'dark';
  setTheme: (theme: Theme) => void;
  isDarkMode: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const THEME_STORAGE_KEY = '@app_theme';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('system');
  const [systemTheme, setSystemTheme] = useState<'light' | 'dark'>('dark');

  // Load theme from storage on app start
  useEffect(() => {
    loadTheme();
    
    // Listen to system theme changes
    const subscription = Appearance.addChangeListener(({ colorScheme }) => {
      setSystemTheme(colorScheme === 'light' ? 'light' : 'dark');
    });

    // Set initial system theme
    setSystemTheme(Appearance.getColorScheme() === 'light' ? 'light' : 'dark');

    return () => subscription?.remove();
  }, []);

  const loadTheme = async () => {
    try {
      const savedTheme = await AsyncStorage.getItem(THEME_STORAGE_KEY);
      if (savedTheme) {
        setThemeState(savedTheme as Theme);
      }
    } catch (error) {
      console.error('Error loading theme:', error);
    }
  };

  const setTheme = async (newTheme: Theme) => {
    try {
      setThemeState(newTheme);
      await AsyncStorage.setItem(THEME_STORAGE_KEY, newTheme);
      
      // Update Android navigation bar
      const actualTheme = newTheme === 'system' ? systemTheme : newTheme;
      setAndroidNavigationBar(actualTheme);
    } catch (error) {
      console.error('Error saving theme:', error);
    }
  };

  const actualTheme: 'light' | 'dark' = theme === 'system' ? systemTheme : theme;
  const isDarkMode = actualTheme === 'dark';

  const value: ThemeContextType = {
    theme,
    actualTheme,
    setTheme,
    isDarkMode,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

// Theme styles
export const getThemeStyles = (isDarkMode: boolean) => ({
  background: isDarkMode ? '#000000' : '#ffffff',
  surface: isDarkMode ? '#000000' : '#f5f5f5',
  card: isDarkMode ? '#000000' : '#ffffff',
  text: isDarkMode ? '#ffffff' : '#000000',
  textSecondary: isDarkMode ? '#cccccc' : '#666666',
  border: isDarkMode ? '#0070F0' : '#e0e0e0',
  primary: '#0070F0',
  primaryText: '#ffffff',
  accent: isDarkMode ? '#2196F3' : '#1976D2',
  danger: '#ef4444',
  warning: '#f59e0b',
  success: '#10b981',
});
