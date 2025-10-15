import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import { OnboardingData } from '@/types/onboarding';
import CircularProgress from '@/components/CircularProgress';

interface ProgressStepProps {
  data: Partial<OnboardingData>;
  updateData: (data: Partial<OnboardingData>) => void;
  onNext: () => void;
  onBack: () => void;
}

export function ProgressStep({ data, onNext }: ProgressStepProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate progress animation
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 99) {
          clearInterval(timer);
          // Auto advance to next step after a short delay
          setTimeout(() => {
            onNext();
          }, 1000);
          return 99;
        }
        return prev + 2;
      });
    }, 50);

    return () => clearInterval(timer);
  }, [onNext]);

  return (
    <View className="flex-1 bg-black items-center justify-center px-6">
      {/* Title */}
      <View className="items-center mt-12 mb-16">
        <Text className="text-white text-2xl font-bold text-center leading-8">
          We create your{'\n'}training plan
        </Text>
      </View>

      {/* Circular Progress */}
      <View className="items-center justify-center mb-16">
        <CircularProgress
          fill={progress}
          size={300}
          width={50}
          tintColor="#2196F3"
          backgroundColor="#333333"
          rotation={-90}
          lineCap="round"
        >
          {(fill) => (
            <Text className="text-white text-5xl font-bold">
              {Math.round(fill)}%
            </Text>
          )}
        </CircularProgress>
      </View>

      {/* Description */}
      <View className="items-center">
        <Text className="text-white text-base text-center leading-6">
          We create a workout according{'\n'}to demographic profile, activity{'\n'}level and interests
        </Text>
      </View>
    </View>
  );
}
