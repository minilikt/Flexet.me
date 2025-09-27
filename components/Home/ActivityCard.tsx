import React from 'react';
import { View, Text } from 'react-native';
import { useTheme, getThemeStyles } from '@/lib/ThemeContext';

interface ActivityCardProps {
  title: string;
  value: string;
  icon: string;
}

export default function ActivityCard({ title, value, icon }: ActivityCardProps) {
  const { isDarkMode } = useTheme();
  const theme = getThemeStyles(isDarkMode);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: theme.card,
        borderRadius: 12,
        padding: 16,
        shadowColor: theme.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.66,
        shadowRadius: 11.1,
        elevation: 11,
      }}
    >
      <View style={{ gap: 8 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <View
            style={{
              backgroundColor: theme.surface,
              borderRadius: 8,
              padding: 8,
              borderWidth: 1,
              borderColor: theme.accent + '99',
            }}
          >
            <Text style={{ fontSize: 16 }}>{icon}</Text>
          </View>
          <Text
            style={{
              color: theme.textSecondary,
              fontSize: 10,
              fontWeight: '600',
              flex: 1,
            }}
          >
            {title}
          </Text>
        </View>

        <Text
          style={{
            color: theme.text,
            fontSize: 18,
            fontWeight: '600',
            textAlign: 'center',
          }}
        >
          {value}
        </Text>
        <View className="h-4 items-center justify-center">
            <View className="w-10 h-2 bg-primary/60 rounded-full" />
        </View>
      </View>
    </View>
  );
}
