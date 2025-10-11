import React, { useState } from 'react';
import { View, Text } from 'react-native';
import { OnboardingData } from '@/types/onboarding';
import { OnboardingButtons } from '../OnboardingButtons';
import { convertKgToLbs, convertLbsToKg } from '@/lib/onboarding-utils';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { WheelPicker } from '@/components/WheelPicker';

interface WeightStepProps {
  data: Partial<OnboardingData>;
  updateData: (data: Partial<OnboardingData>) => void;
  onNext: () => void;
  onBack?: () => void;
}

export function WeightStep({ data, updateData, onNext, onBack }: WeightStepProps) {
  const [unit, setUnit] = useState<'kg' | 'lb'>(data.weightUnit || 'kg');
  const [selectedWeight, setSelectedWeight] = useState<number>(data.weightValue || 70);

  // Generate weight ranges
  const kgWeights = Array.from({ length: 151 }, (_, i) => i + 30); // 30-180 kg
  const lbWeights = Array.from({ length: 271 }, (_, i) => i + 66); // 66-336 lbs
  const weights = unit === 'kg' ? kgWeights : lbWeights;

  const handleUnitChange = (newUnit: 'kg' | 'lb') => {
    if (newUnit === unit) return;

    // Convert current weight to new unit
    const newWeight = newUnit === 'kg' 
      ? convertLbsToKg(selectedWeight) 
      : convertKgToLbs(selectedWeight);

    setUnit(newUnit);
    setSelectedWeight(Math.round(newWeight));
  };

  const handleContinue = () => {
    const weightInKg = unit === 'kg' ? selectedWeight : convertLbsToKg(selectedWeight);
    updateData({
      weightValue: weightInKg,
      weightUnit: unit,
    });
    onNext();
  };

  return (
    <View style={{ flex: 1, paddingHorizontal: 24, backgroundColor: '#111', justifyContent: 'center' }}>
      {/* Title */}
      <View className="items-center mt-8">
        <Text className="text-white text-3xl font-bold text-center mb-8">
          Select Weight
        </Text>
      </View>

      {/* Tabs for unit selection */}
      <View className="items-center mb-8">
        <Tabs value={unit} onValueChange={(v) => handleUnitChange(v as 'kg' | 'lb')} className="w-[240px]">
          <TabsList>
            <TabsTrigger value="lb">Pound</TabsTrigger>
            <TabsTrigger value="kg">Kilogram</TabsTrigger>
          </TabsList>
        </Tabs>
      </View>

      {/* Wheel Picker */}
      <WheelPicker
        items={weights}
        selectedItem={selectedWeight}
        onValueChange={setSelectedWeight}
        title="Weight"
        activeColor="#60a5fa"
        inactiveColor="#fff"
        itemHeight={60}
        visibleItems={5}
      />

      {/* Buttons */}
      <OnboardingButtons
        onContinue={handleContinue}
        onSkip={onNext}
        canContinue
        showSkip={false}
      />
    </View>
  );
}
