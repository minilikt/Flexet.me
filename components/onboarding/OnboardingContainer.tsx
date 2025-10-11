import React, { useState, useCallback } from 'react';
import { View, StatusBar } from 'react-native';
import { OnboardingData, ONBOARDING_STEPS } from '@/types/onboarding';
import { OnboardingHeader } from './OnboardingHeader';
import { PreferredNameStep } from './steps/PreferredNameStep';
import { GenderStep } from './steps/GenderStep';
import { GoalStep } from './steps/GoalStep';
import { AgeStep } from './steps/AgeStep';
import { HeightStep } from './steps/HeightStep';
import { WeightStep } from './steps/WeightStep';
import { GoalWeightStep } from './steps/GoalWeightStep';
import { SleepStep } from './steps/SleepStep';
import { TrainingLevelStep } from './steps/TrainingLevelStep';
import { WaterIntakeStep } from './steps/WaterIntakeStep';
// import { PreferencesStep } from './steps/PreferencesStep';
// import { WorkoutDaysStep } from './steps/WorkoutDaysStep';
// import { SummaryStep } from './steps/SummaryStep';
// import { ProgressStep } from './steps/ProgressStep';
// import { CompleteStep } from './steps/CompleteStep';

interface OnboardingContainerProps {
  navigation: any;
}

const TOTAL_STEPS = 15;

export function OnboardingContainer({ navigation }: OnboardingContainerProps) {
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
      // case 11:
      //   return <PreferencesStep {...commonProps} />;
      // case 12:
      //   return <WorkoutDaysStep {...commonProps} />;
      // case 13:
      //   return <ProgressStep {...commonProps} />;
      // case 14:
      //   return <SummaryStep {...commonProps} />;
      // case 15:
      //   return <CompleteStep {...commonProps} />;
      default:
        return <PreferredNameStep {...commonProps} />;
    }
  };

  return (
    <View className="flex-1 bg-black">
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      <OnboardingHeader 
        currentStep={currentStep} 
        totalSteps={TOTAL_STEPS}
        onBack={goToPreviousStep}
        showSkip={currentStep < 13}
        onSkip={() => goToStep(13)}
      />
      {renderStep()}
    </View>
  );
}
