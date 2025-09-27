import React from 'react';
import { View, Text } from 'react-native';
import { useTheme, getThemeStyles } from '@/lib/ThemeContext';
import WeeklyDayItem from './WeeklyDayItem';

interface WeeklyActivitySectionProps {
  data: {
    days: string[];
    activeStates: boolean[];
  };
}

export default function WeeklyActivitySection({ data }: WeeklyActivitySectionProps) {
  const { isDarkMode } = useTheme();
  const theme = getThemeStyles(isDarkMode);

  return (
    <View
      style={{
        borderRadius: 12,
        padding: 16,
        backgroundColor: theme.card,
        shadowColor: theme.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.8,
        shadowRadius: 11.1,
        elevation: 11,
      }}
    >
      <Text
        style={{
          color: theme.primary,
          fontSize: 18,
          fontWeight: '600',
          marginBottom: 16,
        }}
      >
        Weekly Activity
      </Text>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        {data.days.map((day, index) => (
          <WeeklyDayItem key={index} day={day} isActive={data.activeStates[index]} />
        ))}
      </View>
    </View>
  );
}
