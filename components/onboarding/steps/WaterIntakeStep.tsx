import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { OnboardingData } from '@/types/onboarding';
import { OnboardingButtons } from '../OnboardingButtons';

interface WaterIntakeStepProps {
  data: Partial<OnboardingData>;
  updateData: (data: Partial<OnboardingData>) => void;
  onNext: () => void;
  onBack: () => void;
}

type WaterOption = {
  id: OnboardingData['waterIntake'];
  title: string;
  description: string;
};

const waterOptions: WaterOption[] = [
  { id: 'coffee_tea', title: 'Only coffee or tea', description: 'NO water - 0' },
  { id: 'less_than_2', title: 'Less than 2 glasses', description: 'I train 1-2 times a week' },
  { id: 'glasses_2_6', title: '2-6 glasses', description: 'I train 3-5 times a week' },
  { id: 'glasses_7_10', title: '7-10 glasses', description: 'I train more than 5 times a week' },
  { id: 'more_than_10', title: 'More than 10 glasses', description: 'I train more than 5 times a week' },
];

export function WaterIntakeStep({ data, updateData, onNext, onBack }: WaterIntakeStepProps) {
  const [selectedIntake, setSelectedIntake] = useState<OnboardingData['waterIntake'] | null>(
    data.waterIntake || null
  );

  const handleContinue = () => {
    if (selectedIntake) {
      updateData({ waterIntake: selectedIntake });
      onNext();
    }
  };

  const handleIntakeSelect = (intake: OnboardingData['waterIntake']) => {
    setSelectedIntake(intake);
  };

  const isValid = selectedIntake !== null;

  return (
    <ScrollView className="flex-1 px-6">
      {/* Title */}
      <View className="items-center mt-8 mb-8">
        <Text className="text-white text-3xl font-bold text-center">
          How much water do you drink daily?
        </Text>
      </View>

      {/* Water Options */}
      <View className="justify-center space-y-2">
        {waterOptions.map((option) => (
          <TouchableOpacity
            key={option.id}
            onPress={() => handleIntakeSelect(option.id)}
            className={`mx-4 rounded-2xl border-2 border-white px-6 py-6 ${
              selectedIntake === option.id ? 'bg-white/25' : 'bg-transparent'
            }`}
          >
            <Text className="text-white text-base font-medium mb-1">
              {option.title}
            </Text>
            <Text className="text-blue-200 text-sm">
              {option.description}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Buttons */}
      <OnboardingButtons
        onContinue={handleContinue}
        onSkip={onNext}
        canContinue={isValid}
        showSkip={true}
      />
    </ScrollView>
  );
}
