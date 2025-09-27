import React, { useState } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  useWindowDimensions,
  Text,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { cn } from '@/lib/utils';
import CircularProgress from '@/components/CircularProgress';
import { useTheme, getThemeStyles } from '@/lib/ThemeContext';
import { Search } from '@/components/search';
import { BarbellIcon, ClockIcon, DumbbellIcon, FireIcon, GymIcon, GymWeightIcon, TreadmillIcon } from '@/components/icons';
import DayButton from '@/components/buttons/Day.button';
import { ExerciseCard, ExerciseCardData } from '@/components/workout/exercise.cards';
import { router } from 'expo-router';
import { Progress } from '@/components/ui/progress';


export interface WorkoutData {
  weeklyPlan: DayStatus[];
  workoutSummary: {
    target: string;
    exerciseCount: number;
    duration: number;
    calories: number;
  };
  lastWorkout: {
    streak: number;
    progress: number;
    exerciseCompleted: number;
    duration: string;
    caloriesBurned: string;
    weightLifted: string;
    tutAccuracy: string;
  };
  progressStats: {
    caloriesProgress: number;
    caloriesTarget: number;
    timeMinutes: number;
    timeHours: number;
    weightLifted: number;
    weightRemaining: number;
  };
  exercisesCompleted: ExerciseCardData[];
  categories: CategoryData[];
}

export interface DayStatus {
  day: string;
  isActive: boolean;
}

export interface CategoryData {
  id: string;
  label: string;
  icon: React.ReactNode;
  isActive?: boolean;
}


export interface WorkoutScreenProps {
  className?: string;
  data?: WorkoutData;
  onDaySelect?: (day: string) => void;
}




const defaultWorkoutData: WorkoutData = {
  weeklyPlan: [
    { day: 'M', isActive: true },
    { day: 'T', isActive: false },
    { day: 'W', isActive: false },
    { day: 'T', isActive: true },
    { day: 'F', isActive: false },
    { day: 'S', isActive: false },
    { day: 'S', isActive: true },
  ],
  workoutSummary: {
    target: 'Back, Chest, Shoulder',
    exerciseCount: 8,
    duration: 42,
    calories: 524,
  },
  lastWorkout: {
    streak: 10,
    progress: 70,
    exerciseCompleted: 6,
    duration: '45 minutes',
    caloriesBurned: '356 kcal',
    weightLifted: '1000 lbs',
    tutAccuracy: '68%',
  },
  progressStats: {
    caloriesProgress: 72,
    caloriesTarget: 300,
    timeMinutes: 22,
    timeHours: 15,
    weightLifted: 1800,
    weightRemaining: 700,
  },
  exercisesCompleted: [
    {
      id: '1',
      title: 'Push ups',
      day: 'Monday',
      duration: '115',
      exerciseCount: '5',
      tut: '70%',
      calories: '65 kcal',
      completed: true,
    },
    {
      id: '2',
      title: 'Pull ups',
      day: 'Monday',
      duration: '90',
      exerciseCount: '3',
      tut: '85%',
      calories: '45 kcal',
      completed: true,
    },
    {
      id: '3',
      title: 'Squats',
      day: 'Monday',
      duration: '120',
      exerciseCount: '4',
      tut: '75%',
      calories: '80 kcal',
      completed: true,
    },
  ],
  categories: [
    { id: 'barbell', label: 'Barbell', icon: <BarbellIcon />, isActive: true },
    { id: 'dumbbell', label: 'Dumbbell', icon: <DumbbellIcon />, isActive: false },
    { id: 'device', label: 'Device', icon: <TreadmillIcon />, isActive: false },
  ],
};

export default function WorkoutScreen({
  className,
  data = defaultWorkoutData,
  onDaySelect,
}: WorkoutScreenProps) {
  const [searchText, setSearchText] = useState('');
  const { width, height } = useWindowDimensions();
  const { isDarkMode } = useTheme();
  const styles = getThemeStyles(isDarkMode);
  const isTablet = width >= 768;
  const isLarge = width >= 1024;
  
  // Responsive padding and spacing
  const containerPadding = isLarge ? 32 : isTablet ? 24 : 16;
  const sectionGap = isTablet ? 32 : 26;
  const cardPadding = isTablet ? 28 : 21;
  
  // Responsive font sizes
  const titleSize = isTablet ? 36 : 32;
  const subtitleSize = isTablet ? 20 : 18;
  const bodySize = isTablet ? 16 : 14;

  return (
    <SafeAreaView className={cn("flex-1", className)} style={{ backgroundColor: styles.background }}>
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ 
          paddingBottom: 120,
          paddingHorizontal: containerPadding 
        }}
      >
        <View className="flex-1" style={{ gap: sectionGap }}>
          {/* Header */}
          <View className="items-center pt-4">
            <Text 
              className="font-bold text-center"
              style={{ fontSize: titleSize ,color: styles.text}}
            >
              Workout
            </Text>
          </View>

          {/* Search Bar */}
          
             <Search />

          {/* Categories
          <View className="flex-row gap-3">
            {data.categories.map((category) => (
              <CategoryButton
                key={category.id}
                icon={category.icon}
                label={category.label}
                isActive={category.isActive}
                onPress={() => console.log('Category pressed:', category.id)}
                className="flex-1"
              />
            ))}
          </View> */}

          {/* Weekly Plans */}
          <View className=" rounded-lg" style={{ backgroundColor: styles.background }}>
            <Text 
              className="text-center text-[#0070F0] font-semibold"
              style={{ fontSize: subtitleSize }}
            >
              This Weekly Plans
            </Text>
            
            <View className="gap-4">
              <View className="flex-row items-center justify-between">
                {data.weeklyPlan.map((day, index) => (
                  <DayButton 
                    key={`${day.day}-${index}`}
                    day={day.day} 
                    isActive={day.isActive}
                    onPress={() => onDaySelect?.(day.day)}
                  />
                ))}
              </View>
            </View>
          </View>

          {/* Workout Summary Card */}
          <View className="rounded-lg shadow-blue-600 shadow-lg"  
          style={{
        padding: cardPadding,
        shadowColor: '#0070F0',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.8,
        shadowRadius: 11.1,
        elevation: 11,
        backgroundColor: styles.background,
      }}>
            <Text 
              className="font-semibold mb-5" 
              style={{ fontSize: bodySize ,color: styles.text }}
            >
              Target: {data.workoutSummary.target}
            </Text>
            
            <View className="flex-row items-end justify-around mb-6">
              <View className="items-center gap-3">
                <GymIcon />
                <Text className="text-[13px] font-semibold text-center" style={{ color: styles.text }}>
                  {data.workoutSummary.exerciseCount} exercises
                </Text>
              </View>
              
              <View className="items-center gap-5">
                <ClockIcon />
                <Text className="text-[13px] font-semibold text-center" style={{ color: styles.text }}>
                  {data.workoutSummary.duration} min
                </Text>
              </View>
              
              <View className="items-center gap-5">
                <FireIcon />
                <Text className="text-[13px] font-semibold text-center" style={{ color: styles.text }}>
                  {data.workoutSummary.calories} kcal
                </Text>
              </View>
            </View>
            
            <TouchableOpacity
              onPress={() => {router.push('/exercise');}}
              className="h-[46px] rounded-[39px] bg-[#0070F0] items-center justify-center"
            >
              <Text className="text-black text-[17px] font-bold uppercase tracking-wide">
                Start Workout
              </Text>
            </TouchableOpacity>
          </View>

          {/* Progress Charts */}
         <View className="items-center justify-center">
          
          {/* Progress Charts */}
          <View className="flex-row items-center gap-8" >
            <View className="w-[157px] h-[167px] relative" style={{
              shadowColor: '#0070F0',
              shadowOffset: { width: 0, height: 0 },
              shadowOpacity: 0.8,
              shadowRadius: 11.1,
              elevation: 11,
            }}>
              {/* Chart Area */}
              <View className="absolute left-[27px] top-[22px] w-[98px] h-[98px] items-center justify-center">
                <CircularProgress
                  size={78}
                  width={8}
                  fill={data.progressStats.caloriesProgress}
                  tintColor="#0070F0"
                  backgroundColor="#F5F5F5"
                  rotation={270}
                >
                  {(fill: number) => (
                    <Text className="text-[13px] font-bold text-center" style={{ color: styles.text }}>
                      {fill}%
                    </Text>
                  )}
                </CircularProgress>
              </View>

              {/* Bottom Stats */}
              <View className="absolute bottom-[22px] left-0 right-0">
                {/* Stats Row */}
                <View className="flex-row items-center justify-center">
                  <View className="items-center">
                    <Text className="text-[#0070F0] text-[13px] font-bold text-center">
                      {data.progressStats.caloriesTarget}
                    </Text>
                    <Text className="text-[#959595] text-[10px] text-center">kcal</Text>
                  </View>

                  <View className="items-center mx-3">
                    <Text className="text-[13px] font-bold text-center">
                      {data.progressStats.timeMinutes}
                    </Text>
                    <Text className="text-[#959595] text-[10px] text-center">min</Text>
                  </View>

                  <View className="items-center">
                    <Text className="text-[13px] font-bold text-center">
                      {data.progressStats.timeHours}
                    </Text>
                    <Text className="text-[#959595] text-[10px] text-center">hour</Text>
                  </View>
                </View>
              </View>
            </View>

            {/* Weight Progress */}
            <View className="w-[157px] h-[167px] relative" style={{
              shadowColor: '#0070F0',
              shadowOffset: { width: 0, height: 0 },
              shadowOpacity: 0.8,
              shadowRadius: 11.1,
              elevation: 11,
            }}>
              {/* Gym Icon */}
              <View className="absolute left-[53px] top-[32px]">
                <GymWeightIcon />
              </View>

              {/* Weight Stats */}
              <View className="absolute left-5 mt-4 top-[86px]">
                <Text className="text-[13px] font-bold text-center" style={{ color: styles.text }}>
                  {data.progressStats.weightLifted} kg
                </Text>
                <Text className="text-[#959595] text-[10px] mt-5 text-center">
                  Remaining : {data.progressStats.weightRemaining}
                </Text>
              </View>

              {/* Progress Bar */}
              <View className="absolute bottom-8 left-5 right-5">
                <View className="w-[117px] h-[5px] rounded-[39px] bg-[rgba(149,149,149,0.11)] relative">
                  <View className="w-[61px] h-[5px] rounded-[39px] bg-[#0070F0] absolute left-0 top-0" />
                  
                </View>
              </View>
            </View>
          </View>
          </View>

          {/* Last Workout Complete */}
          <View className="rounded-2xl"  
           style={{
            padding: cardPadding,
            shadowColor: '#0070F0',
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 0.8,
            shadowRadius: 11.1,
            elevation: 11,
            backgroundColor: styles.background,
          }}>
            <View className="items-center gap-4 mb-6">
              <Text 
                className="font-semibold text-center"
                style={{ fontSize: isTablet ? 24 : 20, color: styles.text }}
              >
                Last Workout Complete
              </Text>
              <Text 
                className="text-[#2196F3] text-center"
                style={{ fontSize: 16 }}
              >
                Streak: {data.lastWorkout.streak} days
              </Text>
            </View>
            
            <View className="gap-1 mb-6">
              <View className="flex-row justify-between items-center">
                <Text className="text-[#D4D4D8] text-[14px]">Overall progress:</Text>
                <Text className="text-[14px]" style={{ color: styles.text }}>{data.lastWorkout.progress}%</Text>
              </View>
              
              <View className="mt-2">
                <Progress 
                  value={data.lastWorkout.progress} 
                  className="h-[10px] bg-[#434343]" 
                  indicatorClassName="bg-[#0070F0]" 
                />
              </View>
            </View>
            
            <View className="gap-2 mb-6">
              <View className="flex-row justify-between items-center">
                <Text style={{ color: styles.textSecondary }} className="text-[14px]">Exercise Completed:</Text>
                <Text className="text-[14px] font-medium" style={{ color: styles.text }}>{data.lastWorkout.exerciseCompleted}</Text>
              </View>
              
              <View className="flex-row justify-between items-center">
                <Text style={{ color: styles.textSecondary }} className="text-[14px]">Duration:</Text>
                <Text className="text-[14px] font-medium" style={{ color: styles.text }}>{data.lastWorkout.duration}</Text>
              </View>
              
              <View className="flex-row justify-between items-center">
                <Text style={{ color: styles.textSecondary }} className="text-[14px]">Calories burned:</Text>
                <Text className="text-[14px] font-medium" style={{ color: styles.text }}>{data.lastWorkout.caloriesBurned}</Text>
              </View>
              
              <View className="flex-row justify-between items-center">
                <Text style={{ color: styles.textSecondary }} className="text-[14px]">Weight lifted:</Text>
                <Text className="text-[14px] font-medium" style={{ color: styles.text }}>{data.lastWorkout.weightLifted}</Text>
              </View>
              
              <View className="flex-row justify-between items-center">
                <Text style={{ color: styles.textSecondary }} className="text-[14px]">TUT accuracy</Text>
                <Text className="text-[14px] font-medium" style={{ color: styles.text }}>{data.lastWorkout.tutAccuracy}</Text>
              </View>
            </View>
            
            <TouchableOpacity
              onPress={() => {console.log('See full summary pressed');}}
              className="h-[46px] rounded-[39px] bg-[#0070F0] items-center justify-center"
            >
              <Text className="text-black text-[17px] font-bold uppercase tracking-wide">
                See full summary
              </Text>
            </TouchableOpacity>
          </View>

          {/* Exercises Completed */}
          <View className="gap-6">
            <View className="flex-row justify-between items-center">
              <Text
                className="font-semibold"
                style={{ color: styles.text, fontSize: isTablet ? 20 : 18 }}
              >
                Exercises completed
              </Text>

              <View className="flex-row items-center gap-2">
                <View className="w-2 h-2 rounded-full bg-[#0070F0]" />
                <Text className="text-[#0070F0] text-[12px] font-medium">
                  {data.exercisesCompleted.filter(ex => ex.completed).length} of {data.exercisesCompleted.length}
                </Text>
              </View>
            </View>

            <View className="gap-4">
              {data.exercisesCompleted.map((exercise, index) => (
                <ExerciseCard
                  key={exercise.id}
                  {...exercise}
                  className={cn(
                    "border-l-4",
                    exercise.completed ? "border-l-[#0070F0]" : "border-l-[#333]"
                  )}
                  onPress={() => {
                    console.log('Exercise pressed:', exercise.title);
                  }}
                />
              ))}
            </View>

            {/* Summary Stats */}
            <View className="mt-2 p-4 rounded-lg bg-[#111] border border-[#333]">
              <Text className=" font-semibold text-[16px] mb-3" style={{ color: styles.text }}>Session Summary</Text>

              <View className="flex-row justify-between">
                <View className="items-center">
                  <Text style={{ color: styles.textSecondary }} className="text-[12px] mb-1">Total Time</Text>
                  <Text className=" font-semibold" style={{ color: styles.text }}
>
                    {data.exercisesCompleted.reduce((acc, ex) => acc + parseInt(ex.duration), 0)} sec
                  </Text>
                </View>

                <View className="items-center">
                  <Text style={{ color: styles.textSecondary }} className="text-[12px] mb-1">Total Calories</Text>
                  <Text className="text-[#FF6B35] font-semibold">
                    {data.exercisesCompleted.reduce((acc, ex) => {
                      const calories = parseInt(ex.calories.replace(/[^0-9]/g, ''));
                      return acc + (isNaN(calories) ? 0 : calories);
                    }, 0)} kcal
                  </Text>
                </View>

                <View className="items-center">
                  <Text style={{ color: styles.textSecondary }} className=" text-[12px] mb-1">Avg TUT</Text>
                  <Text className="text-[#0070F0] font-semibold">
                    {Math.round(data.exercisesCompleted.reduce((acc, ex) => {
                      const tut = parseInt(ex.tut.replace('%', ''));
                      return acc + (isNaN(tut) ? 0 : tut);
                    }, 0) / data.exercisesCompleted.length)}%
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      
    </SafeAreaView>
  );
}
