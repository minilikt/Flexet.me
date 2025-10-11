import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { OnboardingData } from '@/types/onboarding';
import { OnboardingButtons } from '../OnboardingButtons';

interface GenderStepProps {
  data: Partial<OnboardingData>;
  updateData: (data: Partial<OnboardingData>) => void;
  onNext: () => void;
  onBack: () => void;
}

export function GenderStep({ data, updateData, onNext, onBack }: GenderStepProps) {
  const [selectedGender, setSelectedGender] = useState<'man' | 'woman' | null>(data.gender || null);

  const handleContinue = () => {
    if (selectedGender) {
      updateData({ gender: selectedGender });
      onNext();
    }
  };

  const handleGenderSelect = (gender: 'man' | 'woman') => {
    setSelectedGender(gender);
  };

  const isValid = selectedGender !== null;

  return (
    <View className="flex-1 px-6">
      {/* Title */}
      <View className="flex-1 justify-center">
        <Text className="text-white text-3xl font-bold text-center mb-16">
          Choose gender
        </Text>

        {/* Gender Options */}
        <View className="space-y-4">
          {/* Man Option */}
          <TouchableOpacity
            onPress={() => handleGenderSelect('man')}
            className={`mx-4 h-20 rounded-2xl border-2 border-white flex-row items-center px-6 ${
              selectedGender === 'man' ? 'bg-white/25' : 'bg-transparent'
            }`}
          >
            <View className="w-8 h-8 rounded-lg bg-white/35 items-center justify-center mr-4">
              <Text className="text-lg">👨</Text>
            </View>
            <Text className="text-white text-base font-medium">Man</Text>
          </TouchableOpacity>

          {/* Woman Option */}
          <TouchableOpacity
            onPress={() => handleGenderSelect('woman')}
            className={`mx-4 h-20 rounded-2xl border-2 border-white flex-row items-center px-6 ${
              selectedGender === 'woman' ? 'bg-white/25' : 'bg-transparent'
            }`}
          >
            <View className="w-8 h-8 rounded-lg bg-white/35 items-center justify-center mr-4">
              <Text className="text-lg">👩</Text>
            </View>
            <Text className="text-white text-base font-medium">Woman</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Buttons */}
      <OnboardingButtons
        onContinue={handleContinue}
        onSkip={onNext}
        canContinue={isValid}
        showSkip={false}
      />
    </View>
  );
}
