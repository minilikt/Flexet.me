import React, { useState, useMemo } from 'react';
import {
  View,
  ScrollView,
  Dimensions,
  Pressable,
  useWindowDimensions,
} from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { useColorScheme } from '@/lib/useColorScheme';
import { Card, CardContent } from '@/components/ui/card';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';
import { getThemeStyles, useTheme } from '@/lib/ThemeContext';

const { width: screenWidth } = Dimensions.get('window');

interface BodyParameterChartProps {
  className?: string;
}

interface TimeFilterButtonProps {
  title: string;
  isActive: boolean;
  onPress: () => void;
  isDark: boolean;
}

// Realistic weight data for different time periods
const weightDataByTimeFilter = {
  '3 Days': {
    labels: ['Mon', 'Tue', 'Wed'],
    data: [72.5, 72.3, 72.1],
    change: -1.4,
    unit: 'kg'
  },
  '1 Week': {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    data: [73.0, 72.8, 72.5, 72.3, 72.2, 72.1, 72.0],
    change: -2.1,
    unit: 'kg'
  },
  '1 Month': {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    data: [74.5, 73.8, 73.2, 72.5],
    change: -3.2,
    unit: 'kg'
  },
  '3 Months': {
    labels: ['Month 1', 'Month 2', 'Month 3'],
    data: [76.8, 74.2, 72.5],
    change: -8.5,
    unit: 'kg'
  },
  '6 Months': {
    labels: ['M1', 'M2', 'M3', 'M4', 'M5', 'M6'],
    data: [80.2, 78.5, 76.8, 75.2, 73.8, 72.5],
    change: -12.3,
    unit: 'kg'
  },
  '1 Year': {
    labels: ['Q1', 'Q2', 'Q3', 'Q4'],
    data: [82.5, 79.2, 76.0, 72.5],
    change: -18.7,
    unit: 'kg'
  }
};

const getChartConfig = (isDark: boolean) => ({
  backgroundColor: 'transparent',
  backgroundGradientFrom: 'transparent',
  backgroundGradientTo: 'transparent',
  decimalPlaces: 1,
  color: (opacity = 1) => isDark ? `rgba(59, 130, 246, ${opacity})` : `rgba(37, 99, 235, ${opacity})`,
  labelColor: (opacity = 1) => isDark ? `rgba(255, 255, 255, ${opacity})` : `rgba(0, 0, 0, ${opacity})`,
  style: {
    borderRadius: 16,
  },
  propsForDots: {
    r: '4',
    strokeWidth: '2',
    stroke: isDark ? '#3b82f6' : '#2563eb',
  },
  propsForBackgroundLines: {
    stroke: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
    strokeWidth: 1,
  },
  propsForLabels: {
    fontSize: 10,
  },
});

const TimeFilterButton: React.FC<TimeFilterButtonProps> = ({ title, isActive, onPress, isDark }) => {
  return (
    <Pressable
      onPress={onPress}
      className={cn(
        'px-3 py-1.5 rounded-lg',
        isActive 
          ? 'bg-blue-500 shadow-inner' 
          : isDark 
            ? 'bg-gray-800 border border-gray-600'
            : 'bg-gray-100 border border-gray-200'
      )}
    >
      <Text className={cn(
        'text-xs font-medium text-center',
        isActive 
          ? 'text-white' 
          : isDark 
            ? 'text-gray-300' 
            : 'text-gray-700'
      )}>
        {title}
      </Text>
    </Pressable>
  );
};

const ResponsiveLineChart = ({ 
  data, 
  config, 
  height = 200,
  bezier = true
}: {
  data: any;
  config: any;
  height?: number;
  bezier?: boolean;
}) => {
  const { width } = useWindowDimensions();
  
  // Calculate responsive width (subtract padding)
  const chartWidth = Math.max(width - 45, 300); // Minimum 300px width
  
  return (
    <LineChart
      data={data}
      width={chartWidth}
      height={height}
      chartConfig={config}
      bezier={bezier}
      withVerticalLines={true}
      withHorizontalLines={true}
      withVerticalLabels={true}
      withHorizontalLabels={true}
      segments={4}
      fromZero={false}
      yAxisInterval={1}
      xLabelsOffset={-5}
      yLabelsOffset={10}
      style={{
        marginVertical: 8,
        borderRadius: 16,
      }}
    />
  );
};

export function BodyParameterChart({ className }: BodyParameterChartProps) {
  const { isDarkMode } = useTheme();
  const theme = getThemeStyles(isDarkMode);
  const [activeTimeFilter, setActiveTimeFilter] = useState('3 Days');
  const { width } = useWindowDimensions();

  const timeFilters = ['3 Days', '1 Week', '1 Month', '3 Months', '6 Months', '1 Year'];

  const responsiveValues = useMemo(() => {
    const isSmallScreen = width < 375;
    const isTablet = width >= 768;

    return {
      chartHeight: isTablet ? 250 : isSmallScreen ? 160 : 200,
      buttonPadding: isSmallScreen ? 1 : 1.5,
      fontSize: isSmallScreen ? 'sm' : 'base',
    };
  }, [width]);

  const currentData = useMemo(() => {
    return weightDataByTimeFilter[activeTimeFilter as keyof typeof weightDataByTimeFilter] || weightDataByTimeFilter['3 Days'];
  }, [activeTimeFilter]);

  const chartConfig = getChartConfig(isDarkMode);

  const chartData = {
    labels: currentData.labels,
    datasets: [
      {
        data: currentData.data,
        strokeWidth: 2,
        color: () => chartConfig.color(1),
      },
    ],
  };

  const isPositiveChange = currentData.change >= 0;

  return (
    <Card className={cn("rounded-2xl p-6 shadow-lg", className)} style={{ backgroundColor: theme.surface, borderColor: theme.border, borderWidth: 1 }}>
      <CardContent className="p-0 space-y-6">

        {/* Header */}
        <View className="flex-row items-center justify-between">
          <View className="space-y-1">
            <Text className="text-lg font-bold" style={{ color: theme.text }}>
              Body Parameter
            </Text>
            <Text className="text-sm" style={{ color: theme.textSecondary }}>
              Weight • {activeTimeFilter}
            </Text>
          </View>

          {/* Change Indicator */}
          <View className="px-3 py-2 rounded-lg items-center" style={{
            backgroundColor: isPositiveChange
              ? isDarkMode ? 'rgba(16,185,129,0.3)' : '#D1FAE5'
              : isDarkMode ? 'rgba(239,68,68,0.3)' : '#FEE2E2'
          }}>
            <Text className="text-sm font-semibold" style={{ color: isPositiveChange ? (isDarkMode ? '#10B981' : '#047857') : (isDarkMode ? '#EF4444' : '#B91C1C') }}>
              {isPositiveChange ? '+' : ''}{currentData.change.toFixed(1)}%
            </Text>
          </View>
        </View>

        {/* Time Filter Buttons */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row space-x-2">
          {timeFilters.map((filter) => (
            <TimeFilterButton
              key={filter}
              title={filter}
              isActive={activeTimeFilter === filter}
              onPress={() => setActiveTimeFilter(filter)}
              isDark={isDarkMode}
            />
          ))}
        </ScrollView>

        {/* Chart */}
        <View className="rounded-xl p-4" style={{ backgroundColor: isDarkMode ? '#1F2937' : '#F3F4F6' }}>
          <ResponsiveLineChart data={chartData} config={chartConfig} height={responsiveValues.chartHeight} bezier />
        </View>

        {/* Stats Summary */}
        <View className="flex-row justify-between items-center">
          {['Current', 'Starting', 'Change'].map((label, idx) => {
            const value = label === 'Current'
              ? currentData.data[currentData.data.length - 1]
              : label === 'Starting'
                ? currentData.data[0]
                : Math.abs(currentData.change);
            const color = label === 'Change'
              ? isPositiveChange
                ? isDarkMode ? '#10B981' : '#047857'
                : isDarkMode ? '#EF4444' : '#B91C1C'
              : theme.text;
            return (
              <View key={label} className="items-center">
                <Text className={cn("text-lg font-semibold", { "text-2xl": label === 'Current' })} style={{ color }}>{value}{currentData.unit}</Text>
                <Text className="text-sm" style={{ color: theme.textSecondary }}>{label}</Text>
              </View>
            );
          })}
        </View>

        {/* Goal Progress */}
        <View className="rounded-lg p-4" style={{ backgroundColor: isDarkMode ? 'rgba(59,130,246,0.15)' : '#DBEAFE' }}>
          <View className="flex-row justify-between items-center mb-2">
            <Text className="text-sm font-medium" style={{ color: isDarkMode ? '#93C5FD' : '#1D4ED8' }}>Goal Progress</Text>
            <Text className="text-sm font-semibold" style={{ color: isDarkMode ? '#93C5FD' : '#1D4ED8' }}>68%</Text>
          </View>

          <View className="w-full h-2 rounded-full" style={{ backgroundColor: isDarkMode ? '#1E3A8A' : '#BFDBFE' }}>
            <View className="h-2 rounded-full" style={{ width: '68%', backgroundColor: isDarkMode ? '#3B82F6' : '#2563EB' }} />
          </View>

          <Text className="text-xs mt-1" style={{ color: isDarkMode ? '#93C5FD' : '#1D4ED8' }}>
            Target: 70.0kg • Remaining: 2.5kg
          </Text>
        </View>

      </CardContent>
    </Card>
  );
}