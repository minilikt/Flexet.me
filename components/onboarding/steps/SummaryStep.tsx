import React, { useMemo } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { OnboardingData } from '@/types/onboarding';
import { calculateBMI, getMetabolismSpeed, convertKgToLbs, convertHeightToFeet } from '@/lib/onboarding-utils';
import { ScrollView } from 'react-native';

interface SummaryStepProps {
  data: Partial<OnboardingData>;
  updateData: (data: Partial<OnboardingData>) => void;
  onNext: () => void;
  onBack: () => void;
}

export function SummaryStep({ data, onNext }: SummaryStepProps) {
  // Log the full onboarding data for debugging/real data display
  console.log('Onboarding Data:', JSON.stringify(data, null, 2));
  const calculations = useMemo(() => {
    const {
      weightValue = 0,
      heightValue = 0,
      age = 0,
      gender = 'man',
      goalWeight = 0,
      weightUnit = 'kg'
    } = data;

    // Convert weight to kg if needed
    const weightKg = weightUnit === 'lb' ? weightValue / 2.20462 : weightValue;
    const goalWeightKg = weightUnit === 'lb' ? goalWeight / 2.20462 : goalWeight;
    
    // Calculate BMI
    const bmi = calculateBMI(weightKg, heightValue);
    
    // Calculate metabolism
    const metabolism = getMetabolismSpeed(weightKg, heightValue, age, gender);
    
    // Calculate weight goal difference
    const weightGoalDiff = Math.abs(goalWeightKg - weightKg);

    return {
      bmi,
      metabolism,
      weightGoalDiff,
      age,
      weightDisplay: weightUnit === 'lb' ? `${Math.round(weightValue)}` : `${Math.round(weightKg)}`
    };
  }, [data]);

  const handleContinue = () => {
    onNext();
  };

  return (
    <View className="flex-1 bg-black px-6">
      {/* Title */}
      <View className="items-center mt-12 mb-12">
        <Text className="text-white text-2xl font-bold text-center leading-8">
          Summary of your{'\n'}body metrics
        </Text>
      </View>

      {/* Blurred Background Effect */}
      <View className="absolute left-32 top-52 w-36 h-60 bg-blue-500/30 rounded-full blur-xl" />

      {/* Metrics Cards */}
      <View className="space-y-4">
        {/* BMI Card - Large */}
        <View className="bg-white/25 border-2 border-white rounded-3xl p-4">
          <Text className="text-blue-200 text-xs font-normal mb-1">
            Your BMI
          </Text>
          <View className="flex-row items-center justify-between">
            <Text className="text-white text-base font-medium">
              {calculations.bmi.value} BMI
            </Text>
            <Text className="text-white text-base font-medium">
              {calculations.bmi.category === 'normal' ? 'Normal' : 
               calculations.bmi.category === 'underweight' ? 'Underweight' :
               calculations.bmi.category === 'overweight' ? 'Overweight' : 'Obese'}
            </Text>
          </View>
        </View>

        {/* Age and Weight Row */}
        <View className="flex-row space-x-4">
          <View className="flex-1 bg-white/25 border-2 border-white rounded-xl p-2">
            <Text className="text-blue-200 text-xs font-normal mb-1">
              Age
            </Text>
            <Text className="text-white text-base font-medium text-right">
              {calculations.age}
            </Text>
          </View>
          
          <View className="flex-1 bg-white/25 border-2 border-white rounded-xl p-4">
            <Text className="text-blue-200 text-xs font-normal mb-1">
              Weight
            </Text>
            <Text className="text-white text-base font-medium text-right">
              {calculations.weightDisplay}
            </Text>
          </View>
        </View>

        {/* Metabolism Speed Card */}
        <View className="bg-white/25 border-2 border-white rounded-xl p-2">
          <Text className="text-blue-200 text-xs font-normal mb-1">
            Metabolism speed
          </Text>
          <Text className="text-white text-base font-medium text-right">
            {calculations.metabolism} Cal/Day
          </Text>
        </View>

        {/* Weight Goal Card */}
        <View className="bg-white/25 border-2 border-white rounded-xl p-2">
          <Text className="text-blue-200 text-xs font-normal mb-1">
            Weight Goal
          </Text>
          <Text className="text-white text-base font-medium text-right">
            {Math.round(calculations.weightGoalDiff)} kilo
          </Text>
        </View>
      </View>

      {/* Continue Button */}
      <View className="mt-auto mb-16">
        <TouchableOpacity
          onPress={handleContinue}
          className="bg-blue-600 rounded-full py-5 shadow-lg"
          style={{
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.53,
            shadowRadius: 7.1,
          }}
        >
          <Text className="text-black text-xl font-bold text-center">
            Continue
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
