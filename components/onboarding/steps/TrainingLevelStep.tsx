import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { OnboardingData } from '@/types/onboarding';
import { OnboardingButtons } from '../OnboardingButtons';

interface TrainingLevelStepProps {
  data: Partial<OnboardingData>;
  updateData: (data: Partial<OnboardingData>) => void;
  onNext: () => void;
  onBack: () => void;
}

type LevelOption = {
  id: OnboardingData['trainingLevel'];
  title: string;
  description: string;
};

const levelOptions: LevelOption[] = [
  { id: 'introductory', title: 'Introductory', description: 'Has no experience' },
  { id: 'beginner', title: 'Beginner', description: 'I want to start training' },
  { id: 'intermediate', title: 'Intermediate', description: 'I train 1-2 times a week' },
  { id: 'medium', title: 'Medium', description: 'I train 3-5 times a week' },
  { id: 'advanced', title: 'Advanced', description: 'I train more than 5 times a week' },
];

export function TrainingLevelStep({ data, updateData, onNext, onBack }: TrainingLevelStepProps) {
  const [selectedLevel, setSelectedLevel] = useState<OnboardingData['trainingLevel'] | null>(
    data.trainingLevel || null
  );

  const handleContinue = () => {
    if (selectedLevel) {
      updateData({ trainingLevel: selectedLevel });
      onNext();
    }
  };

  const handleLevelSelect = (level: OnboardingData['trainingLevel']) => {
    setSelectedLevel(level);
  };

  const isValid = selectedLevel !== null;

  return (
    <ScrollView className="flex-1 px-6">
      {/* Title */}
      <View className="items-center mt-8 mb-8">
        <Text className="text-white text-3xl font-bold text-center">
          Choose training level
        </Text>
      </View>

      {/* Level Options */}
      <View className="justify-center space-y-4">
        {levelOptions.map((option) => (
          <TouchableOpacity
            key={option.id}
            onPress={() => handleLevelSelect(option.id)}
            className={`mx-4 rounded-2xl border-2 border-white px-6 py-6 ${
              selectedLevel === option.id ? 'bg-white/25' : 'bg-transparent'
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
