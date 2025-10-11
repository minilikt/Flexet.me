import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { OnboardingData } from '@/types/onboarding';
import { OnboardingButtons } from '../OnboardingButtons';

interface GoalStepProps {
  data: Partial<OnboardingData>;
  updateData: (data: Partial<OnboardingData>) => void;
  onNext: () => void;
  onBack: () => void;
}

type GoalOption = {
  id: OnboardingData['goal'];
  title: string;
  emoji: string;
  isSelected?: boolean;
};

const goalOptions: GoalOption[] = [
  { id: 'lose_weight', title: 'Lose weight', emoji: '⚖️' },
  { id: 'keep_fit', title: 'Keep fit', emoji: '🍀' },
  { id: 'get_stronger', title: 'Get stronger', emoji: '💪' },
  { id: 'gain_muscle_mass', title: 'Gain muscle mass', emoji: '🏋️' },
];

export function GoalStep({ data, updateData, onNext, onBack }: GoalStepProps) {
  const [selectedGoal, setSelectedGoal] = useState<OnboardingData['goal'] | null>(data.goal || null);

  const handleContinue = () => {
    if (selectedGoal) {
      updateData({ goal: selectedGoal });
      onNext();
    }
  };

  const handleGoalSelect = (goal: OnboardingData['goal']) => {
    setSelectedGoal(goal);
  };

  const isValid = selectedGoal !== null;

  return (
    <View className="flex-1 px-6">
      {/* Title */}
      <View className="flex-1 justify-center">
        <Text className="text-white text-3xl font-bold text-center mb-16">
          Choose main goal
        </Text>

        {/* Goal Options */}
        <View className="space-y-4">
          {goalOptions.map((option) => (
            <TouchableOpacity
              key={option.id}
              onPress={() => handleGoalSelect(option.id)}
              className={`mx-4 h-20 rounded-2xl border-2 border-white flex-row items-center px-6 ${
                selectedGoal === option.id ? 'bg-white/25' : 'bg-transparent'
              }`}
            >
              <View className="w-14 h-14 rounded-xl bg-white/35 items-center justify-center mr-4">
                <Text className="text-2xl">{option.emoji}</Text>
              </View>
              <Text className="text-white text-base font-medium">{option.title}</Text>
            </TouchableOpacity>
          ))}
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
