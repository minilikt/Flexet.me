import React, { useState } from 'react';
import { View, Text, LayoutChangeEvent, Dimensions } from 'react-native';
import { useTheme, getThemeStyles } from '@/lib/ThemeContext';
import DayIndicator from './DayIndicator';

interface StreakSectionProps {
  data: {
    current: number;
    remaining: number;
    target: number;
    weeklyProgress: ('active' | 'today' | 'future')[];
  };
}

export default function StreakSection({ data }: StreakSectionProps) {
  const { isDarkMode } = useTheme();
  const theme = getThemeStyles(isDarkMode);
  const [containerWidth, setContainerWidth] = useState(0);
  const screenWidth = Dimensions.get('window').width;

  const handleLayout = (event: LayoutChangeEvent) => {
    setContainerWidth(event.nativeEvent.layout.width);
  };

  const maxWidth = Math.min(screenWidth * 0.9, 500);
  const indicatorSize = containerWidth > 0 ? Math.min(containerWidth / 8, 40) : 32;
  const circleSize = Math.min(containerWidth * 0.2, 60);
  const fontScale = screenWidth < 360 ? 0.9 : 1;

  return (
    <View
      onLayout={handleLayout}
      style={{
        backgroundColor: theme.card,
        borderRadius: 16,
        padding: screenWidth < 360 ? 12 : 16,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: theme.primary + 'A6',
        maxWidth,
        alignSelf: 'center',
      }}
    >
      <View style={{ flexDirection: screenWidth < 360 ? 'column' : 'row', gap: screenWidth < 360 ? 8 : 12 }}>
        {/* Streak Circle */}
        <View
          style={{
            backgroundColor: theme.card,
            borderRadius: 16,
            alignItems: 'center',
            justifyContent: 'center',
            borderWidth: 1,
            borderColor: theme.primary + '8C',
            padding: screenWidth < 360 ? 6 : 8,
          }}
        >
          <View style={{ alignItems: 'center', gap: 4 }}>
            <View style={{ width: circleSize, height: circleSize, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ fontSize: circleSize * 0.8, color: theme.accent }}>🔥</Text>
            </View>
            <Text style={{ color: theme.primary, fontSize: 16 * fontScale, fontWeight: '400' }}>{data.current}</Text>
            <Text style={{ color: theme.accent, fontSize: 7 * fontScale, fontWeight: '500' }}>days streak</Text>
          </View>
        </View>

        {/* Progress Info */}
        <View style={{ flex: 1, gap: screenWidth < 360 ? 8 : 12 }}>
          <View style={{ gap: 8 }}>
            <Text style={{ color: theme.textSecondary, fontSize: 10 * fontScale, fontWeight: '700' }}>
              Complete {data.remaining} more days to hit {data.target} days!
            </Text>

            <View style={{ position: 'relative', height: screenWidth < 360 ? 12 : 14 }}>
              <View
                style={{
                  height: screenWidth < 360 ? 12 : 14,
                  borderRadius: 8,
                  backgroundColor: theme.surface,
                  borderWidth: 1,
                  borderColor: theme.primary + '4D',
                }}
              />
              <View
                style={{
                  height: screenWidth < 360 ? 12 : 14,
                  borderRadius: 8,
                  backgroundColor: theme.accent,
                  width: `${Math.min((data.current / data.target) * 100, 100)}%`,
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  borderWidth: 1,
                  borderColor: theme.primary + '4D',
                }}
              />
            </View>
          </View>

          <View
            style={{
              borderRadius: 8,
              padding: screenWidth < 360 ? 12 : 16,
              borderWidth: 1,
              borderColor: theme.primary + '8C',
            }}
          >
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 4 }}>
              {data.weeklyProgress.map((state, index) => (
                <DayIndicator key={index} day={['M', 'T', 'W', 'T', 'F', 'S', 'S'][index]} state={state} size={indicatorSize} />
              ))}
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}
