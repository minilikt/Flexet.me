import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { ChevronLeft } from 'lucide-react-native';
import { OnboardingData } from '@/types/onboarding';
import { OnboardingButtons } from '../OnboardingButtons';

interface WorkoutDaysStepProps {
  data: Partial<OnboardingData>;
  updateData: (data: Partial<OnboardingData>) => void;
  onNext: () => void;
  onBack: () => void;
}

type DayOption = {
  id: string;
  label: string;
};

const dayOptions: DayOption[] = [
  { id: 'monday', label: 'Monday' },
  { id: 'tuesday', label: 'Tuesday' },
  { id: 'wednesday', label: 'Wednesday' },
  { id: 'thursday', label: 'Thursday' },
  { id: 'friday', label: 'Friday' },
  { id: 'saturday', label: 'Saturday' },
  { id: 'sunday', label: 'Sunday' },
  { id: 'not_sure', label: "I'm not sure" },
];

export function WorkoutDaysStep({ data, updateData, onNext, onBack }: WorkoutDaysStepProps) {
  const [selectedDays, setSelectedDays] = useState<string[]>(
    data.workoutDays || []
  );

  const handleContinue = () => {
    updateData({ workoutDays: selectedDays });
    onNext();
  };

  const handleDayToggle = (dayId: string) => {
    if (dayId === 'not_sure') {
      // If "I'm not sure" is selected, clear all other selections
      setSelectedDays(['not_sure']);
    } else {
      // Remove "I'm not sure" if any specific day is selected
      const newDays = selectedDays.filter(day => day !== 'not_sure');
      
      if (newDays.includes(dayId)) {
        setSelectedDays(newDays.filter(day => day !== dayId));
      } else {
        setSelectedDays([...newDays, dayId]);
      }
    }
  };

  return (
    <ScrollView className="bg-black">
      <View className="flex-1 px-6">
        {/* Title */}
        <View className="items-center mt-8 mb-16">
          <Text className="text-white text-2xl font-bold text-center leading-8">
            Choose days for a{'\n'}work out
          </Text>
        </View>

        {/* Day Options */}
        <View className="space-y-4">
          {dayOptions.map((option) => (
            <TouchableOpacity
              key={option.id}
              onPress={() => handleDayToggle(option.id)}
              className="flex-row items-center py-3 px-1"
            >
              {/* Checkbox */}
              <View 
                className={`w-4 h-4 rounded border border-white mr-3 ${
                  selectedDays.includes(option.id) ? 'bg-white' : 'bg-transparent'
                }`}
              />
              
              {/* Label */}
              <Text className="text-white text-base font-medium">
                {option.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}
