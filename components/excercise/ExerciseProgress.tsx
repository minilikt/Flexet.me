import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import Svg, { Rect, Path } from 'react-native-svg';
import { Text } from '@/components/ui/text';
import { useTheme, getThemeStyles } from '@/lib/ThemeContext';
import ExerciseImage from './exerciseImage';
import { ExerciseData } from './ExerciseScreen';

interface ExerciseProgressProps {
  exercise: ExerciseData;
  isTablet?: boolean;
}

const ExerciseProgress: React.FC<ExerciseProgressProps> = React.memo(({ exercise, isTablet = false }) => {
  const { isDarkMode } = useTheme();
  const styles = getThemeStyles(isDarkMode);

  return (
    <View className="items-center gap-9 px-4">
      <View className="flex-row items-center justify-between w-full">
        <View className="flex-row items-center gap-4">
          <View>
            <Text className="font-bold" style={{ fontSize: isTablet ? 14 : 13, color: styles.textSecondary }}>
              {exercise.completedSets}/{exercise.totalSets} Done
            </Text>
            <Text className="font-bold" style={{ fontSize: isTablet ? 21 : 19, color: styles.text }}>
              {exercise.name}
            </Text>
          </View>
        </View>

        <TouchableOpacity className="w-12 h-12 rounded-full items-center justify-center" style={{ backgroundColor: styles.primary }} accessible accessibilityLabel="Mark exercise as complete" accessibilityRole="button">
          <Svg width={24} height={24} viewBox="0 0 23 23" fill="none">
            <Rect x="0.8" y="0.95" width="21.69" height="21.69" rx="10.84" fill={styles.primary}/>
            <Path d="M7 11L9 13L15 7" stroke={styles.primaryText} strokeWidth="2" strokeLinecap="round"/>
          </Svg>
        </TouchableOpacity>
      </View>

      <ExerciseImage uri={exercise.image} isTablet={isTablet} />
    </View>
  );
});

export default ExerciseProgress;
