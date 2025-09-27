import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Text } from '@/components/ui/text';
import { useTheme, getThemeStyles } from '@/lib/ThemeContext';

interface RestTimerProps {
  currentTime: string;
  isActive: boolean;
  onTimerAdjust?: (adjustment: number) => void;
  onSkip?: () => void;
  isTablet?: boolean;
}

const RestTimer: React.FC<RestTimerProps> = React.memo(({ currentTime, isActive, onTimerAdjust, onSkip, isTablet = false }) => {
  const { isDarkMode } = useTheme();
  const styles = getThemeStyles(isDarkMode);

  return (
    <View className="px-3 py-5">
      <LinearGradient
        colors={isDarkMode ? ['rgba(0,0,0,0)', styles.background] : ['rgba(255,255,255,0)', styles.background]}
        style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 20 }}
      />

      <View
        style={{
          marginHorizontal: 12,
          paddingHorizontal: 8,
          paddingVertical: 8,
          borderRadius: 16,
          flexDirection: 'row',
          alignItems: 'center',
          gap: 16,
          backgroundColor: styles.card,
          shadowColor: styles.primary,
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: isDarkMode ? 0.4 : 0.3,
          shadowRadius: 15,
          elevation: 15,
        }}
      >
        <View className="flex-1 items-center gap-2">
          <View className="flex-row items-center gap-7">
            <TouchableOpacity onPress={() => onTimerAdjust?.(-15)} accessible accessibilityLabel="Decrease timer by 15 seconds" accessibilityRole="button">
              <Text style={{ fontSize: isTablet ? 15 : 13, fontWeight: 'bold', color: styles.primary }}>-15</Text>
            </TouchableOpacity>

            <Text style={{ fontSize: isTablet ? 23 : 21, fontWeight: 'bold', color: styles.text }}>{currentTime}</Text>

            <TouchableOpacity onPress={() => onTimerAdjust?.(15)} accessible accessibilityLabel="Increase timer by 15 seconds" accessibilityRole="button">
              <Text style={{ fontSize: isTablet ? 15 : 13, fontWeight: 'bold', color: styles.primary }}>+15</Text>
            </TouchableOpacity>
          </View>

          <View style={{ width: 256, height: 1, borderRadius: 0.5, backgroundColor: styles.border }}>
            <View style={{ width: 192, height: 1, backgroundColor: styles.primary, borderRadius: 0.5 }} />
          </View>
        </View>

        <TouchableOpacity
          onPress={onSkip}
          style={{ paddingHorizontal: 12, paddingVertical: 8, backgroundColor: styles.primary, borderRadius: 6 }}
          accessible
          accessibilityLabel="Skip rest timer"
          accessibilityRole="button"
        >
          <Text style={{ fontSize: isTablet ? 12 : 10, fontWeight: 'bold', color: styles.primaryText, textTransform: 'uppercase' }}>
            Skip
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
});

export default RestTimer;
