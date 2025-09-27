import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useTheme, getThemeStyles } from '@/lib/ThemeContext';

interface GymCardProps {
  gym: {
    id: string;
    name: string;
    address: string;
    hours: string;
    distance: string;
    rating: number;
  };
  onPress?: () => void;
}

export default function GymCard({ gym, onPress }: GymCardProps) {
  const { isDarkMode } = useTheme();
  const styles = getThemeStyles(isDarkMode);

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <View
        style={{
          width: 187,
          borderRadius: 12,
          padding: 16,
          marginRight: 16,
          backgroundColor: styles.background,
          shadowColor: '#0070F0',
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 0.8,
          shadowRadius: 11.1,
          elevation: 11,
        }}
      >
        <Text style={{ fontSize: 16, fontWeight: 'bold', marginBottom: 8, color: styles.text }}>
          {gym.name}
        </Text>

        <View style={{ gap: 4 }}>
          <Text style={{ fontSize: 12, color: '#72777A' }}>📍 {gym.address}</Text>
          <Text style={{ fontSize: 12, color: '#72777A' }}>🕒 {gym.hours}</Text>
          <Text style={{ fontSize: 12, color: '#72777A' }}>📍 {gym.distance}</Text>
          <Text style={{ fontSize: 12, color: '#72777A' }}>⭐ {gym.rating}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}
