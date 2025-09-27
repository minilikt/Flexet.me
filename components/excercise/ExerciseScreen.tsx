import React, { useEffect, useState, useCallback, useMemo } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  useColorScheme,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path, Rect, Circle } from 'react-native-svg';
import { cn, formatTime, SetStatus } from '@/lib/utils';
import { Text } from '@/components/ui/text';
import { useDevice } from '@/hooks/useDevice';
import { useTimer } from '@/hooks/useTimer';
import ExerciseOptionsMenu from './meuOptions';
import { useTheme, getThemeStyles } from '@/lib/ThemeContext';
import ExerciseHeader from './ExerciseHeader';
import ExerciseProgress from './ExerciseProgress';
import SetItem from './SetItem';
import UpcomingExercises from './UpcomingExercises';
import RestTimer from './ResetTimer';
import AddSetButton from '../buttons/AddSet.button';

export interface ExerciseSet {
  id: number;
  weight: number;
  reps: number;
  isCompleted: boolean;
}

export interface ExerciseData {
  id: string;
  name: string;
  image: string;
  sets: ExerciseSet[];
  totalSets: number;
  completedSets: number;
}

export interface UpcomingExercise {
  id: string;
  name: string;
  image: string;
  totalSets: number;
  completedSets: number;
}

export interface WorkoutSession {
  id: string;
  title: string;
  currentTime: string;
  currentExercise: ExerciseData;
  upcomingExercises: UpcomingExercise[];
  restTimer: {
    currentTime: string;
    isActive: boolean;
  };
}

export interface ExerciseScreenProps {
  className?: string;
  session: WorkoutSession;
  onBack?: () => void;
  status?: Record<string, 'finished' | 'unfinished'>;
  saving?: boolean;
  onFinish?: () => void;
  onSetComplete?: (setId: number) => void;
  onAddSet?: () => void;
  onTimerAdjust?: (adjustment: number) => void;
  onSkipRest?: () => void;
  onExerciseSelect?: (exerciseId: string) => void;
  onExerciseRemove?: (exerciseId: string) => void;
  onExerciseRename?: (exerciseId: string, newName: string) => void;
}



export default function ExerciseScreen({
  className,
  session,
  onBack,
  onFinish,
  onSetComplete,
  onAddSet,
  onTimerAdjust,
  onSkipRest,
  onExerciseSelect,
  onExerciseRemove,
  onExerciseRename,
}: ExerciseScreenProps) {
  const { isDarkMode } = useTheme();
  const styles = getThemeStyles(isDarkMode);
  const { isTablet } = useDevice();
  const [selectedSetId, setSelectedSetId] = useState<number | null>(null);
  const { time: restTime, setTime: setRestTime, adjust: adjustRestTime } = useTimer(60, false);

  const allSetsCompleted = useMemo(() => 
    session.currentExercise.sets.every(set => set.isCompleted),
    [session.currentExercise.sets]
  );

  const firstIncompleteSet = useMemo(() => 
    session.currentExercise.sets.find(set => !set.isCompleted),
    [session.currentExercise.sets]
  );

  const firstIncompleteSetId = firstIncompleteSet?.id || session.currentExercise.sets.length + 1;
  const hasNextExercise = session.upcomingExercises.length > 0;

  const handleSetComplete = useCallback((setId: number) => {
    if (setId === firstIncompleteSetId) {
      onSetComplete?.(setId);
      setSelectedSetId(setId);
      setRestTime(60);
    }
  }, [firstIncompleteSetId, onSetComplete, setRestTime]);

  const handleContinue = useCallback(() => {
    if (hasNextExercise) {
      const nextExerciseId = session.upcomingExercises[0].id;
      onExerciseSelect?.(nextExerciseId);
    } else {
      onFinish?.();
    }
  }, [hasNextExercise, session.upcomingExercises, onExerciseSelect, onFinish]);

  const getSetStatus = useCallback((setId: number): SetStatus => {
    const set = session.currentExercise.sets.find(s => s.id === setId);
    if (!set) return 'upcoming';
    if (set.isCompleted) return 'completed';
    if (setId === firstIncompleteSetId) return 'current';
    return 'upcoming';
  }, [session.currentExercise.sets, firstIncompleteSetId]);

  return (
    <SafeAreaView 
      style={{ 
        flex: 1, 
        backgroundColor: styles.background,
         
      }}
    >
      <ExerciseHeader
        title={session.title}
        currentTime={session.currentTime}
        onBack={onBack}
        onFinish={onFinish}
        isTablet={isTablet}
      />
      
      <ScrollView 
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 140 }}
      >
        <View className="gap-9 py-8">
          <ExerciseProgress 
            exercise={session.currentExercise}
            isTablet={isTablet}
          />
          
          <View className="gap-6 px-4">
            {session.currentExercise.sets.map((set) => (
              <SetItem
                key={set.id}
                set={set}
                status={getSetStatus(set.id)}
                onComplete={() => handleSetComplete(set.id)}
                isTablet={isTablet}
              />
            ))}
            
            {allSetsCompleted ? (
              <TouchableOpacity
                onPress={handleContinue}
                className="relative"
                accessible={true}
                accessibilityLabel={hasNextExercise ? 'Continue to next exercise' : 'Finish workout'}
                accessibilityRole="button"
              >
                <View 
                  className="h-14 rounded-2xl bg-green-600 items-center justify-center"
                  style={{
                    shadowColor: '#000',
                    shadowOffset: { width: 0, height: 0 },
                    shadowOpacity: 0.8,
                    shadowRadius: 33,
                    elevation: 33,
                  }}
                >
                  <Text 
                    className="text-white font-bold"
                    style={{ fontSize: isTablet ? 17 : 15 }}
                  >
                    {hasNextExercise ? 'Continue to Next Exercise' : 'Finish Workout'}
                  </Text>
                </View>
              </TouchableOpacity>
            ) : (
              <AddSetButton 
                onAddSet={onAddSet}
                isTablet={isTablet}
              />
            )}
          </View>
          
          {!allSetsCompleted && (
            <UpcomingExercises
              exercises={session.upcomingExercises}
              onExerciseSelect={onExerciseSelect}
              onExerciseRemove={onExerciseRemove}
              onExerciseRename={onExerciseRename}
              isTablet={isTablet}
            />
          )}
          
          <TouchableOpacity
            onPress={onFinish}
            className="mx-4 h-14 rounded-2xl bg-blue-600 items-center justify-center"
            style={{
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 0 },
              shadowOpacity: 0.8,
              shadowRadius: 33,
              elevation: 33,
            }}
            accessible={true}
            accessibilityLabel="Finish workout"
            accessibilityRole="button"
          >
            <Text 
              className="text-white font-bold"
              style={{ fontSize: isTablet ? 17 : 15 }}
            >
              Finish
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
      
      {(session.restTimer.isActive) && (
        <View className="absolute bottom-0 left-0 right-0">
          <RestTimer
            currentTime={formatTime(restTime)}
            isActive={true}
            onTimerAdjust={adjustRestTime}
            onSkip={() => {
              onSkipRest?.();
              setSelectedSetId(null);
              setRestTime(0);
            }}
            isTablet={isTablet}
          />
        </View>
      )}
    </SafeAreaView>
  );
}