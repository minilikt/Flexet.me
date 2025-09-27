import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Text } from '@/components/ui/text';
import { useTheme, getThemeStyles } from '@/lib/ThemeContext';

interface ExerciseHeaderProps {
  title: string;
  currentTime: string;
  onBack?: () => void;
  onFinish?: () => void;
  isTablet?: boolean;
}

const ExerciseHeader: React.FC<ExerciseHeaderProps> = React.memo(({
  title, currentTime, onBack, onFinish, isTablet = false
}) => {
  const { isDarkMode } = useTheme();
  const styles = getThemeStyles(isDarkMode);

  return (
    <View style={{ backgroundColor: styles.background }}>
      <View className="flex-row items-center justify-between">
        <TouchableOpacity onPress={onBack} className="flex-row items-center gap-4" accessible accessibilityLabel="Go back" accessibilityRole="button">
          <Svg width={27} height={34} viewBox="0 0 27 34" fill="none">
            <Path d="M17 24L10 17L17 10" stroke={styles.text} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </Svg>
          <View className="flex-1">
            <Text className="font-bold" style={{ fontSize: isTablet ? 18 : 16, color: styles.text }}>{title}</Text>
            <View className="flex-row items-center gap-2 mt-1">
              <Text className="font-bold" style={{ fontSize: isTablet ? 26 : 23, color: styles.text }}>{currentTime}</Text>
            </View>
          </View>
        </TouchableOpacity>
        <TouchableOpacity onPress={onFinish} className="px-4 py-2 rounded-full" style={{ backgroundColor: styles.primary }} accessible accessibilityLabel="Finish workout" accessibilityRole="button">
          <Text className="font-bold uppercase" style={{ fontSize: isTablet ? 16 : 15, color: styles.primaryText }}>Finish</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
});

export default ExerciseHeader;
