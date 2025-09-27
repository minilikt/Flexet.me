import React, { useState, useMemo } from 'react';
import {
  View,
  ScrollView,
  Dimensions,
  Pressable,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { LineChart } from 'react-native-chart-kit';
import { useColorScheme } from '@/lib/useColorScheme';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';
import RadarChart from '@/components/RadarChart';
import { BodyParameterChart } from '@/components/BodyParameter';
import { getThemeStyles, useTheme } from '@/lib/ThemeContext';
import { MetricCard } from '@/components/analysis/Metric.card';
import { FireIcon } from '@/components/icons';
import { MiniChart } from '@/components/analysis/minichart';
import { ClockIcon, Target } from 'lucide-react-native';
import TimeFilterButton from '@/components/analysis/timeFilter.button';

const { width: screenWidth } = Dimensions.get('window');


interface BodyPartData {
  name: string;
  percentage: number;
}





// Realistic data for different time periods
const bodyPartDataByTimeFilter = {
  Week: [
    { name: 'Back', percentage: 25 },
    { name: 'Chest', percentage: 20 },
    { name: 'Cardio', percentage: 18 },
    { name: 'Shoulders', percentage: 10 },
    { name: 'Core', percentage: 8 },
    { name: 'Legs', percentage: 12 },
    { name: 'Triceps', percentage: 4 },
    { name: 'Biceps', percentage: 3 },
  ],
  Month: [
    { name: 'Back', percentage: 22 },
    { name: 'Chest', percentage: 18 },
    { name: 'Cardio', percentage: 15 },
    { name: 'Shoulders', percentage: 12 },
    { name: 'Core', percentage: 10 },
    { name: 'Legs', percentage: 16 },
    { name: 'Triceps', percentage: 4 },
    { name: 'Biceps', percentage: 3 },
  ],
  Year: [
    { name: 'Back', percentage: 20 },
    { name: 'Chest', percentage: 16 },
    { name: 'Cardio', percentage: 18 },
    { name: 'Shoulders', percentage: 10 },
    { name: 'Core', percentage: 9 },
    { name: 'Legs', percentage: 18 },
    { name: 'Triceps', percentage: 5 },
    { name: 'Biceps', percentage: 4 },
  ],
  All: [
    { name: 'Back', percentage: 21 },
    { name: 'Chest', percentage: 17 },
    { name: 'Cardio', percentage: 16 },
    { name: 'Shoulders', percentage: 11 },
    { name: 'Core', percentage: 9 },
    { name: 'Legs', percentage: 17 },
    { name: 'Triceps', percentage: 5 },
    { name: 'Biceps', percentage: 4 },
  ],
};

// Chart data types
type TimeFilter = 'Week' | 'Month' | 'Year' | 'All';
type MetricFilter = 'Weight' | 'Calories' | 'Time';

interface ChartData {
  labels: string[];
  datasets: { data: number[] }[];
}

type ChartDataByTime = {
  [key in TimeFilter]: ChartData;
};

type ChartDataByMetricAndTime = {
  [key in MetricFilter]: ChartDataByTime;
};

// Realistic chart data for different metrics and time periods
const chartDataByMetricAndTime: ChartDataByMetricAndTime = {
  Weight: {
    Week: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      datasets: [{ data: [72.5, 72.3, 72.1, 71.9, 71.8, 71.7, 71.6] }],
    },
    Month: {
      labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
      datasets: [{ data: [73.2, 72.8, 72.3, 71.9] }],
    },
    Year: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      datasets: [{ data: [78.5, 77.2, 76.0, 75.1, 74.3, 73.5, 72.8, 72.2, 71.8, 71.5, 71.3, 71.1] }],
    },
    All: {
      labels: ['2021', '2022', '2023', '2024'],
      datasets: [{ data: [82.0, 78.5, 75.0, 71.5] }],
    },
  },
  Calories: {
    Week: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      datasets: [{ data: [2100, 2250, 2450, 2300, 2150, 1950, 2050] }],
    },
    Month: {
      labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
      datasets: [{ data: [2200, 2350, 2400, 2250] }],
    },
    Year: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      datasets: [{ data: [2400, 2350, 2300, 2250, 2200, 2150, 2100, 2150, 2200, 2250, 2300, 2350] }],
    },
    All: {
      labels: ['2021', '2022', '2023', '2024'],
      datasets: [{ data: [2800, 2600, 2400, 2200] }],
    },
  },
  Time: {
    Week: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      datasets: [{ data: [45, 60, 75, 55, 50, 40, 35] }],
    },
    Month: {
      labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
      datasets: [{ data: [50, 60, 65, 55] }],
    },
    Year: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      datasets: [{ data: [40, 45, 50, 55, 60, 65, 70, 65, 60, 55, 50, 45] }],
    },
    All: {
      labels: ['2021', '2022', '2023', '2024'],
      datasets: [{ data: [30, 40, 50, 60] }],
    },
  },
};

// Realistic metrics data for different time periods
const metricsDataByTimeFilter = {
  Week: {
    calories: { value: '1,840', trend: 'up' },
    hours: { value: '8.5', trend: 'up' },
    workouts: { value: '5', trend: 'stable' },
    progress: { value: '72%', trend: 'up' },
  },
  Month: {
    calories: { value: '7,200', trend: 'up' },
    hours: { value: '32', trend: 'up' },
    workouts: { value: '22', trend: 'stable' },
    progress: { value: '68%', trend: 'up' },
  },
  Year: {
    calories: { value: '86,400', trend: 'up' },
    hours: { value: '384', trend: 'up' },
    workouts: { value: '260', trend: 'stable' },
    progress: { value: '85%', trend: 'up' },
  },
  All: {
    calories: { value: '259,200', trend: 'up' },
    hours: { value: '1,152', trend: 'up' },
    workouts: { value: '780', trend: 'stable' },
    progress: { value: '92%', trend: 'up' },
  },
};

const getChartConfig = (isDark: boolean, metric: string) => {
  let color;
  switch (metric) {
    case 'Weight':
      color = (opacity = 1) => `rgba(76, 175, 80, ${opacity})`; // Green
      break;
    case 'Calories':
      color = (opacity = 1) => `rgba(255, 152, 0, ${opacity})`; // Orange
      break;
    case 'Time':
      color = (opacity = 1) => `rgba(33, 150, 243, ${opacity})`; // Blue
      break;
    default:
      color = (opacity = 1) => `rgba(33, 150, 243, ${opacity})`;
  }
  
  return {
    backgroundGradientFrom: isDark ? '#000000' : '#ffffff',
    backgroundGradientTo: isDark ? '#000000' : '#ffffff',
    color,
    strokeWidth: 2,
    barPercentage: 0.5,
    useShadowColorFromDataset: false,
    labelColor: (opacity = 1) => isDark ? `rgba(255, 255, 255, ${opacity})` : `rgba(0, 0, 0, ${opacity})`,
  };
};


const timeFilters: TimeFilter[] = ['Week', 'Month', 'Year', 'All'];
const metricFilters: MetricFilter[] = ['Weight', 'Calories', 'Time'];

export default function analytics() {
  const { isDarkColorScheme } = useColorScheme();
  const [activeTimeFilter, setActiveTimeFilter] = useState('Week');
  const [activeMetricFilter, setActiveMetricFilter] = useState('Calories');
  const [selectedDataPoint, setSelectedDataPoint] = useState<string | null>(null);
  // Get appropriate chart data based on metric and time filter
  const getChartData = () => {
    const metric = activeMetricFilter as MetricFilter;
    const time = activeTimeFilter as TimeFilter;
    return chartDataByMetricAndTime[metric][time] || chartDataByMetricAndTime.Calories.Week;
  };
  const currentBodyPartData = useMemo(() => {
    return bodyPartDataByTimeFilter[activeTimeFilter as keyof typeof bodyPartDataByTimeFilter] || bodyPartDataByTimeFilter.Week;
  }, [activeTimeFilter]);

  // Convert bodyPartData to RadarChart format
  const radarChartData = useMemo(() => {
    return currentBodyPartData.map(part => ({
      key: part.name,
      value: part.percentage,
    }));
  }, [currentBodyPartData]);

  // Get appropriate chart data based on metric and time filter

  // Get current metrics data based on time filter
  const currentMetricsData = useMemo(() => {
    return metricsDataByTimeFilter[activeTimeFilter as keyof typeof metricsDataByTimeFilter] || metricsDataByTimeFilter.Week;
  }, [activeTimeFilter]);

  // Get mini chart data based on metric
  const getMiniChartData = (metric: string) => {
    switch (metric) {
      case 'Calories': 
        return activeTimeFilter === 'Week' ? [1800, 1900, 2000, 2100, 2200] :
               activeTimeFilter === 'Month' ? [6000, 6500, 7000, 7500, 8000] :
               activeTimeFilter === 'Year' ? [70000, 75000, 80000, 85000, 90000] :
               [200000, 220000, 240000, 260000, 280000];
      case 'Active Hours': 
        return activeTimeFilter === 'Week' ? [6, 7, 8, 9, 10] :
               activeTimeFilter === 'Month' ? [25, 28, 30, 32, 35] :
               activeTimeFilter === 'Year' ? [300, 320, 340, 360, 380] :
               [900, 1000, 1100, 1200, 1300];
      case 'Workout': 
        return activeTimeFilter === 'Week' ? [4, 5, 6, 7, 8] :
               activeTimeFilter === 'Month' ? [18, 20, 22, 24, 26] :
               activeTimeFilter === 'Year' ? [220, 230, 240, 250, 260] :
               [650, 700, 750, 800, 850];
      case 'Goal Progress': 
        return activeTimeFilter === 'Week' ? [60, 65, 70, 75, 80] :
               activeTimeFilter === 'Month' ? [55, 60, 65, 70, 75] :
               activeTimeFilter === 'Year' ? [70, 75, 80, 85, 90] :
               [80, 85, 90, 95, 100];
      default: return [20, 45, 28, 80, 43];
    }
  };

  // Get date range text based on time filter
  const getDateRangeText = () => {
    const now = new Date();
    switch (activeTimeFilter) {
      case 'Week':
        const weekStart = new Date(now);
        weekStart.setDate(now.getDate() - 6);
        return `${formatDate(weekStart)} - ${formatDate(now)}`;
      case 'Month':
        return `${now.toLocaleString('default', { month: 'long' })} ${now.getFullYear()}`;
      case 'Year':
        return `${now.getFullYear()}`;
      default:
        return 'All Time';
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const handleTimeFilterChange = (filter: string) => {
    setActiveTimeFilter(filter);
    setSelectedDataPoint(null); // Reset selected data point when time filter changes
  };
  const { isDarkMode } = useTheme();
  const theme = getThemeStyles(isDarkMode);
  return (
    <ScrollView
      className="flex-1"
      style={{ backgroundColor: theme.background }}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 20 }}
    >
      <View className="px-5 pt-14 pb-8 space-y-6">
        
        {/* Header */}
        <View className="items-center space-y-8">
          <Text
            className="text-3xl font-bold text-center px-4 py-2"
            style={{ color: theme.primary }}
          >
            Analytics
          </Text>

          {/* Summary Header */}
          <View className="flex-row items-center justify-between w-full">
            <Text className="text-xl font-bold" style={{ color: theme.primary }}>
              {activeTimeFilter} Summary
            </Text>
            <Text className="text-xs" style={{ color: theme.textSecondary }}>
              {getDateRangeText()}
            </Text>
          </View>
        </View>

        {/* Body Analytics Card */}
        <Card
          className="rounded-2xl p-8 shadow-lg"
          style={{
            backgroundColor: theme.surface,
            borderWidth: 1,
            borderColor: isDarkMode ? 'rgba(0,112,240,0.5)' : theme.border,
          }}
        >
          <CardContent className="p-0">

            {/* Time Filter Buttons */}
            <View className="mb-8">
              <View
                className="rounded-2xl p-1 flex-row space-x-1"
                style={{
                  backgroundColor: theme.surface,
                  borderWidth: 1,
                  borderColor: isDarkMode ? 'rgba(0,112,240,0.3)' : theme.border,
                }}
              >
                {timeFilters.map((filter) => (
                  <TimeFilterButton
                    key={filter}
                    title={filter}
                    isActive={activeTimeFilter === filter}
                    onPress={() => handleTimeFilterChange(filter)}
                    isDark={isDarkMode}
                  />
                ))}
              </View>
            </View>

            {/* Radar Chart */}
            <View className="h-80 mb-4">
              <RadarChart
                data={radarChartData}
                maxValue={30}
                levels={6}
                strokeColor={isDarkMode ? '#59a6ff' : '#1976D2'}
                gridColor={isDarkMode ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.1)'}
                fillColor={isDarkMode ? 'rgba(59,147,255,0.4)' : 'rgba(33,150,243,0.3)'}
                labelColor={isDarkMode ? '#dfeeff' : '#1565C0'}
                labelFontSize={12}
                backgroundColor="transparent"
                animate
                animationDuration={600}
                style={{ flex: 1 }}
                onDataPointPress={setSelectedDataPoint}
              />
            </View>

            {/* Selected Data Point Info */}
            {selectedDataPoint && (
              <View
                className="p-3 rounded-lg mb-4"
                style={{ backgroundColor: isDarkMode ? '#003366' : '#cce5ff' }}
              >
                <Text
                  className="text-sm text-center"
                  style={{ color: isDarkMode ? theme.text : '#003366' }}
                >
                  {selectedDataPoint}:{' '}
                  {radarChartData.find(d => d.key === selectedDataPoint)?.value}% of workouts
                </Text>
              </View>
            )}
          </CardContent>
        </Card>

        {/* Metrics Section */}
        <Card
          className="rounded-2xl p-4 shadow-lg"
          style={{ backgroundColor: theme.surface, borderColor: isDarkMode ? 'rgba(0,112,240,0.3)' : theme.border, borderWidth: 1 }}
        >
          <CardContent className="p-0 space-y-4">
            {/* Metric Filter Buttons */}
            <View className="flex-row justify-center space-x-1">
              {metricFilters.map((filter) => (
                <Pressable
                  key={filter}
                  onPress={() => setActiveMetricFilter(filter)}
                  className={cn(
                    'px-6 py-3 rounded-3xl',
                    activeMetricFilter === filter
                      ? 'bg-blue-500 shadow-inner'
                      : isDarkMode
                        ? 'bg-black border border-blue-500/30'
                        : 'bg-gray-100 border border-gray-200'
                  )}
                >
                  <Text className={cn(
                    'text-xs font-semibold',
                    activeMetricFilter === filter 
                      ? 'text-white' 
                      : isDarkMode 
                        ? 'text-gray-300' 
                        : 'text-gray-700'
                  )}>
                    {filter}
                  </Text>
                </Pressable>
              ))}
            </View>

            {/* Main Chart */}
            <View
              className="rounded-lg p-4"
              style={{ backgroundColor: isDarkMode ? '#1A1A1A' : '#F5F5F5' }}
            >
              <LineChart
                data={getChartData()}
                width={screenWidth - 80}
                height={180}
                chartConfig={getChartConfig(isDarkMode, activeMetricFilter)}
                bezier
                style={{ borderRadius: 8 }}
              />
            </View>

            <Text className="text-xs" style={{ color: theme.textSecondary }}>
              {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </Text>
          </CardContent>
        </Card>

        {/* Body Parameter Chart */}
        <BodyParameterChart   />

        {/* Activity Cards */}
        <Card
          className="rounded-2xl p-4 shadow-lg"
          style={{ backgroundColor: theme.surface, borderColor: isDarkMode ? 'rgba(0,112,240,0.3)' : theme.border, borderWidth: 1 }}
        >
          <CardContent className="p-0 space-y-4">
            <View className="items-center space-y-2">
              <Text className="text-lg font-bold text-center" style={{ color: theme.primary }}>
                Total Activity
              </Text>
              <Text className="text-xs text-center" style={{ color: theme.textSecondary }}>
                {activeTimeFilter === 'Week' ? '7 Days' : activeTimeFilter === 'Month' ? '4 Weeks' : activeTimeFilter === 'Year' ? '12 Months' : 'All Time'}
              </Text>
            </View>

            {/* Metric Cards */}
            <View className="space-y-4">
              <View className="flex-row space-x-4">
                <MetricCard
                  title="Calories"
                  value={currentMetricsData.calories.value}
                  icon={<FireIcon  />}
                  chart={<MiniChart data={getMiniChartData('Calories')} isDark={isDarkMode} />}
                  isDark={isDarkMode}
                />
                <MetricCard
                  title="Active Hours"
                  value={currentMetricsData.hours.value}
                  icon={<ClockIcon />}
                  chart={<MiniChart data={getMiniChartData('Active Hours')} isDark={isDarkMode} />}
                  isDark={isDarkMode}
                />
              </View>

              <View className="flex-row space-x-4">
                <MetricCard
                  title="Workout"
                  value={currentMetricsData.workouts.value}
                  icon={<FireIcon />}
                  chart={<MiniChart data={getMiniChartData('Workout')} isDark={isDarkMode} />}
                  isDark={isDarkMode}
                />
                <MetricCard
                  title="Goal Progress"
                  value={currentMetricsData.progress.value}
                  icon={<Target />}
                  chart={<MiniChart data={getMiniChartData('Goal Progress')} isDark={isDarkMode} />}
                  isDark={isDarkMode}
                />
              </View>
            </View>
          </CardContent>
        </Card>

        {/* Streak Section and other components remain the same */}
      </View>
    </ScrollView>
  );
}