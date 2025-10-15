import React, { useState, useEffect } from 'react';
import { View } from 'react-native';
import { OnboardingData } from '@/types/onboarding';
import { OnboardingButtons } from '../OnboardingButtons';
import { WheelPicker } from '@/components/WheelPicker';

interface AgeStepProps {
  data: Partial<OnboardingData>;
  updateData: (data: Partial<OnboardingData>) => void;
  onNext: () => void;
  onBack?: () => void;
}
export function AgeStep({ data, updateData, onNext, onBack }: AgeStepProps) {
  const handleContinue = () => onNext();

  return (
    <View style={{ flex: 1, paddingHorizontal: 24, backgroundColor: '#111', justifyContent: 'center' }}>
      <WheelPicker
        items={Array.from({ length: 68 }, (_, i) => i + 13)}
        selectedItem={data.age ?? 25}
        onValueChange={(age) => {
          console.log('Age selected:', age);
          updateData({ age });
        }}
        title="Select your age"
        activeColor="#60a5fa"
        inactiveColor="#fff"
        itemHeight={50}
        visibleItems={7}
      />
      <OnboardingButtons
        onContinue={handleContinue}
        onSkip={onNext}
        canContinue={true}
        showSkip={true}
      />
    </View>
  );
}
