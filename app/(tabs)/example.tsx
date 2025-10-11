import { WheelPicker } from '@/components/WheelPicker';
import React, { useState } from 'react';
import { View, Text } from 'react-native';

export default function Example() {
  const [age, setAge] = useState<number>(25);

  const handleContinue = () => {
    console.log('Confirmed age:', age);
    // proceed to next step
  };

  const handleSkip = () => {
    console.log('Skipped');
    // proceed to next step
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#111', paddingHorizontal: 24, justifyContent: 'center' }}>
      <WheelPicker
        items={Array.from({ length: 68 }, (_, i) => i + 13)}
        selectedItem={age}
        onValueChange={(value) => setAge(value)}
        title="Select your age"
        activeColor="#60a5fa"
        inactiveColor="#fff"
        itemHeight={50}
        visibleItems={7}
      />

      {/* Buttons */}
      {/* <OnboardingButtons
        onContinue={handleContinue}
        onSkip={handleSkip}
        canContinue
        showSkip
      /> */}
    </View>
  );
}
