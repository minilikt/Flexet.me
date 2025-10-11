import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';

interface OnboardingButtonsProps {
  onContinue?: () => void;
  onSkip?: () => void;
  canContinue?: boolean;
  showSkip?: boolean;
  continueText?: string;
  skipText?: string;
}

export function OnboardingButtons({ 
  onContinue, 
  onSkip, 
  canContinue = true, 
  showSkip = true,
  continueText = 'Continue',
  skipText = 'Skip'
}: OnboardingButtonsProps) {
  return (
    <View className="pb-8 pt-4 space-y-4">
      {/* Continue Button */}
      <TouchableOpacity
        onPress={onContinue}
        disabled={!canContinue}
        className={`mx-8 h-16 rounded-full items-center justify-center ${
          canContinue ? 'bg-blue-600' : 'bg-blue-600/50'
        }`}
        style={{
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.55,
          shadowRadius: 25,
          elevation: 8,
        }}
      >
        <Text className="text-black text-xl font-bold">
          {continueText}
        </Text>
      </TouchableOpacity>

      {/* Skip Button */}
      {showSkip && (
        <TouchableOpacity
          onPress={onSkip}
          className="mx-8 h-16 rounded-full items-center justify-center bg-white"
          style={{
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.55,
            shadowRadius: 25,
            elevation: 8,
          }}
        >
          <Text className="text-black text-xl font-bold">
            {skipText}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
