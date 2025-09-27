import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Text } from '@/components/ui/text';
import { useTheme, getThemeStyles } from '@/lib/ThemeContext';
import { ExerciseSet } from './ExerciseScreen';
import { SetStatus } from '@/lib/utils';

interface SetItemProps {
  set: ExerciseSet;
  status: SetStatus;
  onComplete?: () => void;
  isTablet?: boolean;
}

const SetItem: React.FC<SetItemProps> = React.memo(({ set, status, onComplete, isTablet = false }) => {
  const { isDarkMode } = useTheme();
  const styles = getThemeStyles(isDarkMode);
  const isDisabled = status === 'upcoming';
  const isCompleted = status === 'completed';

  return (
    <TouchableOpacity
      onPress={!isDisabled ? onComplete : undefined}
      activeOpacity={isDisabled ? 1 : 0.7}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderRadius: 16,
        backgroundColor: isCompleted ? styles.primary : styles.card,
        borderWidth: 1,
        borderColor: isDisabled ? styles.border : styles.primary,
        shadowColor: isDisabled ? 'transparent' : isCompleted ? 'transparent' : styles.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: isDisabled ? 0 : isCompleted ? 0 : isDarkMode ? 0.3 : 0.2,
        shadowRadius: 5,
        elevation: 5,
      }}
      accessible
      accessibilityLabel={`Set ${set.id}, ${set.weight} kg, ${set.reps} reps`}
      accessibilityRole="button"
      accessibilityState={{ checked: isCompleted, disabled: isDisabled }}
    >
      <View className="flex-row items-center gap-4">
        <View
          style={{
            width: 24,
            height: 24,
            borderRadius: 12,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: isCompleted ? styles.primaryText : 'transparent',
            borderWidth: isCompleted ? 0 : 2,
            borderColor: isDisabled ? styles.border : styles.text,
          }}
        >
          {isCompleted && (
            <Svg width={14} height={14} viewBox="0 0 14 14" fill="none">
              <Path d="M3 7L6 10L11 5" stroke={styles.primary} strokeWidth="2" strokeLinecap="round"/>
            </Svg>
          )}
        </View>

        <Text style={{ fontSize: isTablet ? 23 : 21, fontWeight: 'bold', color: isCompleted ? styles.primaryText : isDisabled ? styles.textSecondary : styles.text }}>
          {set.id}
        </Text>
      </View>

      <View className="flex-row items-center gap-3">
        <View style={{ paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12, minWidth: 64, backgroundColor: isCompleted ? 'rgba(255,255,255,0.2)' : styles.surface }}>
          <Text style={{ fontSize: isTablet ? 23 : 21, fontWeight: 'bold', textAlign: 'center', color: isCompleted ? styles.primaryText : styles.text }}>
            {set.weight}
          </Text>
        </View>
        <Text style={{ fontSize: isTablet ? 16 : 14, color: isCompleted ? styles.primaryText : isDisabled ? styles.textSecondary : styles.text }}>KG</Text>
      </View>

      <View className="flex-row items-center gap-3">
        <View style={{ paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12, minWidth: 64, backgroundColor: isCompleted ? 'rgba(255,255,255,0.2)' : styles.surface }}>
          <Text style={{ fontSize: isTablet ? 23 : 21, fontWeight: 'bold', textAlign: 'center', color: isCompleted ? styles.primaryText : styles.text }}>
            {set.reps}
          </Text>
        </View>
        <Text style={{ fontSize: isTablet ? 16 : 14, color: isCompleted ? styles.primaryText : isDisabled ? styles.textSecondary : styles.text }}>Reps</Text>
      </View>
    </TouchableOpacity>
  );
});

export default SetItem;
