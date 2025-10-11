import React, { useState } from 'react';
import { View, Text } from 'react-native';
import { OnboardingData } from '@/types/onboarding';
import { OnboardingButtons } from '../OnboardingButtons';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { WheelPicker } from '@/components/WheelPicker';

interface HeightStepProps {
  data: Partial<OnboardingData>;
  updateData: (data: Partial<OnboardingData>) => void;
  onNext: () => void;
  onBack?: () => void;
}

export function HeightStep({ data, updateData, onNext, onBack }: HeightStepProps) {
  const [unit, setUnit] = useState<'cm' | 'ft'>(data.heightUnit || 'cm');
  const [selectedHeight, setSelectedHeight] = useState<number>(data.heightValue || 170);

  // Generate height ranges
  const cmHeights = Array.from({ length: 91 }, (_, i) => i + 140); // 140-230 cm
  const ftHeights = Array.from({ length: 25 }, (_, i) => {
    const totalInches = 56 + i; // 4'8" = 56 inches
    const feet = Math.floor(totalInches / 12);
    const inches = totalInches % 12;
    return { feet, inches, display: `${feet}'${inches}"`, cm: Math.round(totalInches * 2.54) };
  });

  const heights = unit === 'cm' ? cmHeights : ftHeights.map(h => h.cm);

  const handleUnitChange = (newUnit: 'cm' | 'ft') => {
    if (newUnit === unit) return;
    setUnit(newUnit);
    const newHeights = newUnit === 'cm' ? cmHeights : ftHeights.map(h => h.cm);
    const closestHeight = newHeights.reduce((prev, curr) =>
      Math.abs(curr - selectedHeight) < Math.abs(prev - selectedHeight) ? curr : prev
    );
    setSelectedHeight(closestHeight);
  };

  const handleContinue = () => {
    updateData({
      heightValue: selectedHeight,
      heightUnit: unit
    });
    onNext();
  };

  const displayHeight = (height: number) => {
    if (unit === 'cm') return height.toString();
    const ftHeight = ftHeights.find(h => h.cm === height);
    return ftHeight ? ftHeight.display.replace('"', '') : height.toString();
  };

  return (
    <View style={{ flex: 1, paddingHorizontal: 24, backgroundColor: '#111', justifyContent: 'center' }}>
      {/* Title */}
      <View className="items-center mt-8">
        <Text className="text-white text-3xl font-bold text-center mb-8">
          Select height
        </Text>
      </View>

      {/* Tabs for unit selection */}
      <View className="items-center mb-8">
        <Tabs value={unit} onValueChange={(v) => handleUnitChange(v as 'cm' | 'ft')} className="w-[240px]">
          <TabsList>
            <TabsTrigger value="ft">Feet</TabsTrigger>
            <TabsTrigger value="cm">Centimetre</TabsTrigger>
          </TabsList>
        </Tabs>
      </View>

      {/* Wheel Picker */}
      <WheelPicker
        items={heights}
        selectedItem={selectedHeight}
        onValueChange={setSelectedHeight}
        title="Height"
        activeColor="#60a5fa"
        inactiveColor="#fff"
        itemHeight={50}
        visibleItems={7}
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
