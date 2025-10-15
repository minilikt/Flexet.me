import React, { useState, useCallback } from 'react';
import { View, StatusBar } from 'react-native';
import { OnboardingData, ONBOARDING_STEPS } from '@/types/onboarding';
import { PreferredNameStep } from '@/components/onboarding/steps/PreferredNameStep';
import { GenderStep } from '@/components/onboarding/steps/GenderStep';
import { GoalStep } from '@/components/onboarding/steps/GoalStep';
import { AgeStep } from '@/components/onboarding/steps/AgeStep';
import { HeightStep } from '@/components/onboarding/steps/HeightStep';
import { WeightStep } from '@/components/onboarding/steps/WeightStep';
import { GoalWeightStep } from '@/components/onboarding/steps/GoalWeightStep';
import { SleepStep } from '@/components/onboarding/steps/SleepStep';
import { TrainingLevelStep } from '@/components/onboarding/steps/TrainingLevelStep';
import { WaterIntakeStep } from '@/components/onboarding/steps/WaterIntakeStep';
import { OnboardingHeader } from '@/components/onboarding//OnboardingHeader';
// import { PreferencesStep } from '@/components/onboarding/steps/PreferencesStep';
import { WorkoutDaysStep } from '@/components/onboarding/steps/WorkoutDaysStep';
import { SummaryStep } from '@/components/onboarding/steps/SummaryStep';
import { ProgressStep } from '@/components/onboarding/steps/ProgressStep';
import { CompleteStep } from '@/components/onboarding/steps/CompleteStep';

interface OnboardingContainerProps {
  navigation: any;
}

const TOTAL_STEPS = 15;

export default function OnboardingScreen({ navigation }: OnboardingContainerProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [data, setData] = useState<Partial<OnboardingData>>({
    heightUnit: 'cm',
    weightUnit: 'kg',
    workoutDays: [],
  });

  const updateData = useCallback((newData: Partial<OnboardingData>) => {
    setData(prev => ({ ...prev, ...newData }));
  }, []);

  const goToNextStep = useCallback(() => {
    if (currentStep < TOTAL_STEPS) {
      setCurrentStep(prev => prev + 1);
    }
  }, [currentStep]);

  const goToPreviousStep = useCallback(() => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  }, [currentStep]);

  const goToStep = useCallback((step: number) => {
    if (step >= 1 && step <= TOTAL_STEPS) {
      setCurrentStep(step);
    }
  }, []);

  const renderStep = () => {
    const commonProps = {
      data,
      updateData,
      onNext: goToNextStep,
      onBack: goToPreviousStep,
      goToStep,
      navigation,
    };

    switch (currentStep) {
      case 1:
        return <PreferredNameStep {...commonProps} />;
      case 2:
        return <GenderStep {...commonProps} />;
      case 3:
        return <GoalStep {...commonProps} />;
      case 4:
        return <AgeStep {...commonProps} />;
      case 5:
        return <HeightStep {...commonProps} />;
      case 6:
        return <WeightStep {...commonProps} />;
      case 7:
        return <GoalWeightStep {...commonProps} />;
      case 8:
        return <SleepStep {...commonProps} />;
      case 9:
        return <WaterIntakeStep {...commonProps} />;
      case 10:
        return <TrainingLevelStep {...commonProps} />;
      case 11:
        // return <PreferencesStep {...commonProps} />;
        return <WorkoutDaysStep {...commonProps} />;
      case 12:
        return <WorkoutDaysStep {...commonProps} />;
      case 13:
        return <ProgressStep {...commonProps} />;
      case 14:
        return <SummaryStep {...commonProps} />;
      case 15:
        return <CompleteStep {...commonProps} />;
      default:
        return <PreferredNameStep {...commonProps} />;
    }
  };

  return (
    <View className="flex-1 bg-black">
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      {/* {currentStep < 13 && ( */}
        <OnboardingHeader 
          currentStep={currentStep} 
          totalSteps={TOTAL_STEPS}
          onBack={goToPreviousStep}
          showSkip={currentStep < 13}
          onSkip={() => goToStep(13)}
        />
      {/* )} */}
      {renderStep()}
    </View>
  );
}
