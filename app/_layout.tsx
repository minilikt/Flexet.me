import '@/global.css';

import { NAV_THEME } from '@/lib/theme';
import { LanguageProvider } from '@/lib/language';
import { ThemeProvider } from '@react-navigation/native';
import { PortalHost } from '@rn-primitives/portal';
import { Slot } from 'expo-router';
import { ChatbotDrawer } from '@/components/chatbot-drawer';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'nativewind';

export default function Layout() {

  const { colorScheme } = useColorScheme();

  return (
    <LanguageProvider>
      <ThemeProvider value={NAV_THEME[colorScheme ?? 'light']}>
        <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
  <Slot />
  <ChatbotDrawer />
        <PortalHost />
      </ThemeProvider>
    </LanguageProvider>
  );
}
