import React from 'react';
import { View, Text } from 'react-native';
import { useTheme, getThemeStyles } from '@/lib/ThemeContext';

interface WeeklyDayItemProps {
  day: string;
  isActive: boolean;
}

export default function WeeklyDayItem({ day, isActive }: WeeklyDayItemProps) {
  const { isDarkMode } = useTheme();
  const styles = getThemeStyles(isDarkMode);

  return (
    <View
      style={{
        borderRadius: 9,
        padding: 1,
        borderWidth: 1,
        borderColor: 'rgba(184,244,224,0.60)',
        backgroundColor: styles.background,
      }}
    >
      <View
        style={{
          borderRadius: 9,
          padding: 12,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: isActive ? '#2196F3' : '#D9ECFC',
        }}
      >
        <Text style={{ fontSize: 14, fontWeight: '600', color: styles.text }}>{day}</Text>
      </View>
    </View>
  );
}
