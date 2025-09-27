import React from 'react';
import { View, Text } from 'react-native';
import { useTheme, getThemeStyles } from '@/lib/ThemeContext';

interface DayIndicatorProps {
  day: string;
  state: 'active' | 'today' | 'future';
  size: number;
}

export default function DayIndicator({ day, state, size }: DayIndicatorProps) {
  const { isDarkMode } = useTheme();
  const theme = getThemeStyles(isDarkMode);

  const getBackgroundColor = () => {
    switch (state) {
      case 'active':
        return theme.primary;
      case 'today':
        return theme.accent;
      default:
        return theme.surface;
    }
  };

  const getTextColor = () => {
    switch (state) {
      case 'active':
      case 'today':
        return theme.primaryText;
      default:
        return theme.textSecondary;
    }
  };

  return (
    <View
      style={{
        width: size,
        height: size,
        backgroundColor: getBackgroundColor(),
        borderRadius: size / 4,
        justifyContent: 'center',
        alignItems: 'center',
        marginHorizontal: 2,
      }}
    >
      <Text style={{ fontSize: size * 0.3, fontWeight: '600', color: getTextColor() }}>{day}</Text>
    </View>
  );
}
