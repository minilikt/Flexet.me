import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { OnboardingData } from '@/types/onboarding';

interface CompleteStepProps {
  data: Partial<OnboardingData>;
  updateData: (data: Partial<OnboardingData>) => void;
  onNext: () => void;
  onBack: () => void;
  navigation: any;
}

export function CompleteStep({ navigation }: CompleteStepProps) {
  const handleStartTraining = () => {
    // Navigate to main app
    navigation.replace('(tabs)', { screen: 'index' });
  };

  return (
    <View className="flex-1 bg-black items-center justify-center px-8">
      {/* Title */}
      <View className="items-center mt-12 mb-48">
        <Text className="text-white text-2xl font-bold text-center leading-8">
          We create your training{'\n'}plan
        </Text>
      </View>

      {/* Icon/Illustration */}
      <View className="items-center justify-center mb-48">
        <View className="w-40 h-40 items-center justify-center">
          {/* Custom route icon illustration */}
          <View className="flex-row items-center">
            {/* Left circle */}
            <View className="w-16 h-16 bg-blue-500 rounded-full" />
            
            {/* Curved path */}
            <View className="mx-2">
              <View className="w-20 h-8 border-4 border-blue-500 rounded-full border-b-transparent border-l-transparent" />
            </View>
            
            {/* Right circle */}
            <View className="w-12 h-12 bg-blue-500 rounded-full" />
          </View>
        </View>
      </View>

      {/* Start Training Button */}
      <View className="w-full">
        <TouchableOpacity
          onPress={handleStartTraining}
          className="bg-blue-600 rounded-full py-5 shadow-lg"
          style={{
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.53,
            shadowRadius: 7.1,
          }}
        >
          <Text className="text-black text-xl font-bold text-center">
            Start Training
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
