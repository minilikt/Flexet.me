import React, { useState, useCallback } from 'react';
import { View, TouchableOpacity, Image, TextInput } from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';
import { Text } from '@/components/ui/text';
import { useTheme, getThemeStyles } from '@/lib/ThemeContext';
import ExerciseOptionsMenu from './meuOptions';
import { UpcomingExercise } from './ExerciseScreen';

interface UpcomingExercisesProps {
  exercises: UpcomingExercise[];
  onExerciseSelect?: (exerciseId: string) => void;
  onExerciseRemove?: (exerciseId: string) => void;
  onExerciseRename?: (exerciseId: string, newName: string) => void;
  isTablet?: boolean;
}

const UpcomingExercises: React.FC<UpcomingExercisesProps> = React.memo(({
  exercises,
  onExerciseSelect,
  onExerciseRemove,
  onExerciseRename,
  isTablet = false
}) => {
  const { isDarkMode } = useTheme();
  const styles = getThemeStyles(isDarkMode);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [renameInput, setRenameInput] = useState('');
  const [isRenaming, setIsRenaming] = useState<string | null>(null);

  const handleRename = useCallback((exerciseId: string, currentName: string) => {
    setRenameInput(currentName);
    setIsRenaming(exerciseId);
    setActiveMenu(null);
  }, []);

  const confirmRename = useCallback((exerciseId: string) => {
    if (renameInput.trim()) {
      onExerciseRename?.(exerciseId, renameInput.trim());
    }
    setIsRenaming(null);
    setRenameInput('');
  }, [renameInput, onExerciseRename]);

  const cancelRename = useCallback(() => {
    setIsRenaming(null);
    setRenameInput('');
  }, []);

  return (
    <View className="gap-4 px-6">
      {exercises.map((exercise, index) => (
        <View key={exercise.id} className="relative">
          <TouchableOpacity
            onPress={() => onExerciseSelect?.(exercise.id)}
            className="flex-row items-center gap-6"
            accessible
            accessibilityLabel={`Select ${exercise.name}`}
            accessibilityRole="button"
          >
            <View style={{ width: 60, height: isTablet ? 75 : 70, borderRadius: 13, overflow: 'hidden' }}>
              <Image
                source={{ uri: exercise.image }}
                style={{ width: '100%', height: '100%', backgroundColor: styles.card }}
                resizeMode="cover"
              />
            </View>

            <View className="flex-1 flex-row items-center justify-between">
              <View className="flex-1">
                {isRenaming === exercise.id ? (
                  <View className="flex-row items-center gap-2">
                    <TextInput
                      value={renameInput}
                      onChangeText={setRenameInput}
                      style={{
                        flex: 1,
                        fontSize: isTablet ? 20 : 18,
                        fontWeight: 'bold',
                        paddingHorizontal: 12,
                        paddingVertical: 8,
                        borderRadius: 8,
                        borderWidth: 1,
                        color: styles.text,
                        backgroundColor: styles.card,
                        borderColor: styles.primary,
                      }}
                      autoFocus
                      onSubmitEditing={() => confirmRename(exercise.id)}
                      placeholder="Exercise name"
                      placeholderTextColor={styles.textSecondary}
                    />
                    <TouchableOpacity onPress={() => confirmRename(exercise.id)} className="p-2">
                      <Svg width={16} height={16} viewBox="0 0 16 16" fill="none">
                        <Path d="M3 8L6 11L13 4" stroke={styles.primary} strokeWidth="2" strokeLinecap="round"/>
                      </Svg>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={cancelRename} className="p-2">
                      <Svg width={16} height={16} viewBox="0 0 16 16" fill="none">
                        <Path d="M12 4L4 12M4 4L12 12" stroke={styles.danger} strokeWidth="2" strokeLinecap="round"/>
                      </Svg>
                    </TouchableOpacity>
                  </View>
                ) : (
                  <>
                    <Text style={{ fontSize: isTablet ? 20 : 18, fontWeight: 'bold', color: styles.text }}>
                      {exercise.name}
                    </Text>
                    <Text style={{ fontSize: isTablet ? 14 : 12, fontWeight: 'bold', color: styles.textSecondary }}>
                      {exercise.completedSets}/{exercise.totalSets} Done
                    </Text>
                  </>
                )}
              </View>

              {isRenaming !== exercise.id && (
                <TouchableOpacity
                  onPress={() => setActiveMenu(activeMenu === exercise.id ? null : exercise.id)}
                  className="p-2"
                  accessible
                  accessibilityLabel="Exercise options"
                  accessibilityRole="button"
                >
                  <Svg width={16} height={3} viewBox="0 0 19 5" fill="none">
                    <Circle cx={15.8} cy={2.5} r={1.1} stroke={styles.text} strokeWidth={2}/>
                    <Circle cx={9.1} cy={2.5} r={1.1} stroke={styles.text} strokeWidth={2}/>
                    <Circle cx={2.4} cy={2.5} r={1.1} stroke={styles.text} strokeWidth={2}/>
                  </Svg>
                </TouchableOpacity>
              )}
            </View>
          </TouchableOpacity>

          <ExerciseOptionsMenu
            isVisible={activeMenu === exercise.id}
            onClose={() => setActiveMenu(null)}
            onRemove={() => onExerciseRemove?.(exercise.id)}
            onRename={() => handleRename(exercise.id, exercise.name)}
            isTablet={isTablet}
          />

          {index < exercises.length - 1 && (
            <View style={{ height: 1, marginLeft: 80, marginTop: 16, backgroundColor: styles.border }} />
          )}
        </View>
      ))}
    </View>
  );
});

export default UpcomingExercises;
