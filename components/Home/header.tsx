import React from 'react';
import { View, Text, Image } from 'react-native';
import { useTheme, getThemeStyles } from '@/lib/ThemeContext';
import CircularButton from '../buttons/Circular.button';
import { router } from 'expo-router';

interface HeaderProps {
  user: { avatar: string; name: string; greeting: string };
  onSearchPress?: () => void;
  onSettingsPress?: () => void;
}

export default function Header({ user }: HeaderProps) {
  const { isDarkMode } = useTheme();
  const theme = getThemeStyles(isDarkMode);
  const hour = new Date().getHours();

  // Determine greeting
  let greeting;
  if (hour < 12) {
    greeting = 'Good morning';
  } else if (hour < 18) {
    greeting = 'Good afternoon';
  } else {
    greeting = 'Good evening';
  }
  return (
    <View className="flex-row justify-between items-center top-8">
      {/* Profile Section */}
      <View className="flex-row items-center">
        <Image
          source={{ uri: user.avatar }}
          className="w-12 h-12 rounded-full"
          style={{ borderWidth: 3, borderColor: theme.primary }}
        />
        <View className="ml-4">
          <View className="flex-row items-baseline">
            <Text style={{ color: theme.text, fontSize: 32, fontWeight: '400' }}>Hello </Text>
            <Text style={{ color: theme.text, fontSize: 32, fontWeight: '700' }}>{user.name}</Text>
            <Text style={{ color: theme.text, fontSize: 32, fontWeight: '700' }}>,</Text>
          </View>
          <Text style={{ color: theme.textSecondary, fontSize: 15, fontWeight: '400' }}>
            {greeting}
          </Text>
        </View>
      </View>

      {/* Action Buttons */}
      <View className="flex-row gap-2">
        <CircularButton icon="search" onPress={() => router.replace('/workout')} />
        <CircularButton icon="settings" onPress={() => router.replace('/settings')} />
      </View>
    </View>
  );
}
