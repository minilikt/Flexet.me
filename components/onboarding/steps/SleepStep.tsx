import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { OnboardingData } from '@/types/onboarding';
import { OnboardingButtons } from '../OnboardingButtons';

interface SleepStepProps {
  data: Partial<OnboardingData>;
  updateData: (data: Partial<OnboardingData>) => void;
  onNext: () => void;
  onBack: () => void;
}

export function SleepStep({ data, updateData, onNext, onBack }: SleepStepProps) {
  const [selectedHours, setSelectedHours] = useState(data.sleepHours || 7);

  const handleContinue = () => {
    updateData({ sleepHours: selectedHours });
    onNext();
  };

  const handleHoursChange = (change: number) => {
    const newHours = Math.max(3, Math.min(12, selectedHours + change));
    setSelectedHours(newHours);
  };

  return (
    <View className="flex-1 px-8">
      {/* Title */}
      <View className="flex-1 justify-center items-center">
        <Text className="text-white text-3xl font-bold text-center mb-16">
          How much sleep do you get?
        </Text>

        {/* Sleep Hours Input */}
        <View className="items-center mb-8">
          <View className="border border-white rounded-lg px-8 py-4 flex-row items-center">
            <TouchableOpacity
              onPress={() => handleHoursChange(-1)}
              className="w-8 h-8 items-center justify-center"
            >
              <Text className="text-white text-2xl font-light">−</Text>
            </TouchableOpacity>
            
            <View className="mx-8 items-center">
              <Text className="text-white text-3xl font-bold">{selectedHours}</Text>
            </View>
            
            <TouchableOpacity
              onPress={() => handleHoursChange(1)}
              className="w-8 h-8 items-center justify-center"
            >
              <Text className="text-white text-2xl font-light">+</Text>
            </TouchableOpacity>
          </View>
          
          <Text className="text-white text-base mt-2 opacity-75">hr</Text>
        </View>

        {/* Hours suggestion */}
        <Text className="text-white/60 text-sm text-center">
          Most adults need 7-9 hours of sleep per night
        </Text>
      </View>

      {/* Buttons */}
      <OnboardingButtons
        onContinue={handleContinue}
        onSkip={onNext}
        canContinue={true}
        showSkip={false}
      />
    </View>
  );
}
