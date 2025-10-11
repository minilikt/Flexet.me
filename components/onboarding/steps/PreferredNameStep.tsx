import React, { useState } from 'react';
import { View, Text, TextInput } from 'react-native';
import { OnboardingData } from '@/types/onboarding';
import { OnboardingButtons } from '../OnboardingButtons';

interface PreferredNameStepProps {
  data: Partial<OnboardingData>;
  updateData: (data: Partial<OnboardingData>) => void;
  onNext: () => void;
  onBack: () => void;
}

export function PreferredNameStep({ data, updateData, onNext, onBack }: PreferredNameStepProps) {
  const [name, setName] = useState(data.preferredName || '');

  const handleContinue = () => {
    updateData({ preferredName: name });
    onNext();
  };

  const isValid = name.trim().length > 0;

  return (
    <View className="flex-1 px-8">
      {/* Title */}
      <View className="flex-1 justify-center items-center">
        <Text className="text-white text-3xl font-bold text-center mb-16">
          Preferred Name
        </Text>

        {/* Input Field */}
        <View className="w-full">
          <TextInput
            value={name}
            onChangeText={setName}
            className="text-white text-xl text-center py-4 border-b-2 border-white/60"
            placeholder="Enter your name"
            placeholderTextColor="#888"
            autoFocus
            returnKeyType="next"
            onSubmitEditing={isValid ? handleContinue : undefined}
          />
          <View className="h-0.5 bg-white/60 mt-1" />
        </View>
      </View>

      {/* Buttons */}
      <OnboardingButtons
        onContinue={handleContinue}
        onSkip={onNext}
        canContinue={isValid}
        showSkip={true}
      />
    </View>
  );
}
