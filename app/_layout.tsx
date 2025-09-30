import '@/global.css';

import { LanguageProvider } from '@/lib/language';
import { PortalHost } from '@rn-primitives/portal';
import { Slot } from 'expo-router';
import { ChatbotDrawer } from '@/components/chatbot-drawer';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'nativewind';
import { ThemeProvider } from '@/lib/ThemeContext';

export default function Layout() {

  const { colorScheme } = useColorScheme();

  return (
    <LanguageProvider>
      <ThemeProvider>
        <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
        <Slot />
        <ChatbotDrawer />
        <PortalHost />
      </ThemeProvider>
    </LanguageProvider>
  );
}
