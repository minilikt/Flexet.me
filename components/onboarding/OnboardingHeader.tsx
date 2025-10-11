import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { ChevronLeft } from 'lucide-react-native';

interface OnboardingHeaderProps {
  currentStep: number;
  totalSteps: number;
  onBack: () => void;
  showSkip?: boolean;
  onSkip?: () => void;
  showBackButton?: boolean;
}

export function OnboardingHeader({ 
  currentStep, 
  totalSteps, 
  onBack, 
  showSkip = true,
  onSkip,
  showBackButton = true
}: OnboardingHeaderProps) {
  return (
    <View className="flex-row items-center justify-between px-6 pt-12 pb-4">
      {/* Back Button */}
      <TouchableOpacity
        onPress={onBack}
        className="w-6 h-6 items-center justify-center"
        disabled={currentStep === 1 || !showBackButton}
      >
        {(currentStep > 1 && showBackButton) && (
          <ChevronLeft size={24} color="#B4B4B4" />
        )}
      </TouchableOpacity>

      {/* Step Indicator */}
      <View className="flex-1 items-center">
        <Text className="text-white text-center font-medium text-base">
          Step {currentStep} of {totalSteps}
        </Text>
      </View>

      {/* Skip Button */}
      <TouchableOpacity onPress={onSkip} disabled={!showSkip}>
        <Text className={`text-base ${showSkip ? 'text-gray-500' : 'text-transparent'}`}>
          {showSkip ? 'Skip' : ''}
        </Text>
      </TouchableOpacity>
    </View>
  );
}
