import React, { useState } from 'react';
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
  const [selectedAge, setSelectedAge] = useState<number>(data.age || 25);

  const handleContinue = () => {
    updateData({ age: selectedAge });
    onNext();
  };

  return (
    <View style={{ flex: 1, paddingHorizontal: 24, backgroundColor: '#111', justifyContent: 'center' }}>
      {/* Wheel Picker */}
      <WheelPicker
        items={Array.from({ length: 68 }, (_, i) => i + 13)} // 13 to 80
        selectedItem={selectedAge}
        onValueChange={(age) => setSelectedAge(age)}
        title="Select your age"
        activeColor="#60a5fa"
        inactiveColor="#fff"
        itemHeight={50}
        visibleItems={7}
      />

      {/* Buttons */}
      <OnboardingButtons
        onContinue={handleContinue}
        onSkip={onNext}
        canContinue={true}
        showSkip={true}
      />
    </View>
  );
}
