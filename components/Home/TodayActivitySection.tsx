import React from 'react';
import { View, Text } from 'react-native';
import CircularProgress from '../CircularProgress';
import ActivityCard from './ActivityCard';
import { useTheme, getThemeStyles } from '@/lib/ThemeContext';

interface TodayActivityProps {
  data: {
    date: string;
    progress: number;
    activeHours: { value: number; unit: string };
    calories: { value: number; unit: string };
    workouts: { value: number; unit: string };
    goalProgress: { value: number; unit: string };
  };
}

export default function TodayActivitySection({ data }: TodayActivityProps) {
  const { isDarkMode } = useTheme();
  const theme = getThemeStyles(isDarkMode);

  return (
    <View
      style={{
        backgroundColor: theme.surface,
        borderRadius: 16,
        padding: 16,
        gap: 8,
        borderWidth: 1,
        borderColor: theme.border,
        shadowColor: theme.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.8,
        shadowRadius: 11.1,
        elevation: 11,
      }}
    >
      {/* Header */}
      <View className="flex-row justify-between items-center mb-4">
        <View>
          <Text style={{ color: theme.primary, fontSize: 18, fontWeight: '600' }}>Today's Activity</Text>
          <Text style={{ color: theme.textSecondary, fontSize: 12 }}>{data.date}</Text>
        </View>
        <CircularProgress
          size={78}
          width={8}
          fill={data.progress}
          tintColor={theme.primary}
          backgroundColor={theme.surface}
          rotation={270}
        >
          {(fill) => (
            <Text style={{ color: theme.text, fontSize: 13, fontWeight: '700', textAlign: 'center' }}>
              {fill}%
            </Text>
          )}
        </CircularProgress>
      </View>

      {/* Activity Cards */}
      <View className="gap-4">
        <View className="flex-row gap-4">
          <ActivityCard title="Active Hours" value={data.activeHours.value + data.activeHours.unit} icon="⏱️" />
          <ActivityCard title="Calories" value={data.calories.value + data.calories.unit} icon="🔥" />
        </View>
        <View className="flex-row gap-4">
          <ActivityCard title="Workout" value={data.workouts.value + data.workouts.unit} icon="🏃" />
          <ActivityCard title="Goal Progress" value={data.goalProgress.value + data.goalProgress.unit} icon="🎯" />
        </View>
      </View>
    </View>
  );
}
