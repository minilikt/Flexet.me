import React, { useState, useRef } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { OnboardingData } from '@/types/onboarding';
import { OnboardingButtons } from '../OnboardingButtons';
import { convertKgToLbs, convertLbsToKg } from '@/lib/onboarding-utils';

interface GoalWeightStepProps {
  data: Partial<OnboardingData>;
  updateData: (data: Partial<OnboardingData>) => void;
  onNext: () => void;
  onBack: () => void;
}

const ITEM_HEIGHT = 60;
const VISIBLE_ITEMS = 5;

export function GoalWeightStep({ data, updateData, onNext, onBack }: GoalWeightStepProps) {
  const [unit, setUnit] = useState<'kg' | 'lb'>(data.weightUnit || 'kg');
  const currentWeight = data.weightValue || 70;
  const [selectedGoalWeight, setSelectedGoalWeight] = useState(data.goalWeight || currentWeight - 5);
  const scrollViewRef = useRef<ScrollView>(null);

  // Generate weight ranges around current weight
  const minWeight = Math.max(30, currentWeight - 30);
  const maxWeight = currentWeight + 30;
  const kgWeights = Array.from({ length: maxWeight - minWeight + 1 }, (_, i) => minWeight + i);
  const lbWeights = kgWeights.map(kg => Math.round(convertKgToLbs(kg)));

  const weights = unit === 'kg' ? kgWeights : lbWeights;

  const handleContinue = () => {
    const goalWeightInKg = unit === 'kg' ? selectedGoalWeight : convertLbsToKg(selectedGoalWeight);
    updateData({ goalWeight: goalWeightInKg });
    onNext();
  };

  const handleUnitChange = (newUnit: 'kg' | 'lb') => {
    if (newUnit !== unit) {
      let newWeight: number;
      if (newUnit === 'kg') {
        newWeight = unit === 'lb' ? convertLbsToKg(selectedGoalWeight) : selectedGoalWeight;
      } else {
        newWeight = unit === 'kg' ? convertKgToLbs(selectedGoalWeight) : selectedGoalWeight;
      }
      
      setUnit(newUnit);
      setSelectedGoalWeight(Math.round(newWeight));
      
      setTimeout(() => {
        const newWeights = newUnit === 'kg' ? kgWeights : lbWeights;
        const index = newWeights.indexOf(Math.round(newWeight));
        if (index >= 0) {
          scrollViewRef.current?.scrollTo({
            y: index * ITEM_HEIGHT,
            animated: true,
          });
        }
      }, 100);
    }
  };

  const onScroll = (event: any) => {
    const y = event.nativeEvent.contentOffset.y;
    const index = Math.round(y / ITEM_HEIGHT);
    const newWeight = weights[index];
    if (newWeight && newWeight !== selectedGoalWeight) {
      setSelectedGoalWeight(newWeight);
    }
  };

  const renderWeightItem = (weight: number, index: number) => {
    const isSelected = weight === selectedGoalWeight;
    const distance = Math.abs(weights.indexOf(selectedGoalWeight) - index);
    
    let opacity = 1;
    let fontSize = 52;
    let fontWeight: any = '700';
    
    if (distance === 1) {
      opacity = 0.7;
      fontSize = 35;
      fontWeight = '400';
    } else if (distance >= 2) {
      opacity = 0.3;
      fontSize = 25;
      fontWeight = '400';
    }

    return (
      <View
        key={weight}
        style={{ height: ITEM_HEIGHT }}
        className="items-center justify-center flex-row"
      >
        <Text
          style={{
            color: '#ffffff',
            fontSize,
            fontWeight,
            opacity,
          }}
        >
          {weight}
        </Text>
        {isSelected && (
          <Text
            style={{
              color: '#ffffff',
              fontSize: 14,
              opacity: 0.8,
              marginLeft: 8,
              marginTop: 10,
            }}
          >
            {unit}
          </Text>
        )}
      </View>
    );
  };

  return (
    <View className="flex-1 px-8">
      {/* Title */}
      <View className="items-center mt-8">
        <Text className="text-white text-3xl font-bold text-center mb-8">
          Select goal weight
        </Text>
      </View>

      {/* Unit Toggle */}
      <View className="items-center mb-12">
        <View className="bg-gray-100 rounded-2xl p-1 flex-row">
          <TouchableOpacity
            onPress={() => handleUnitChange('lb')}
            className={`px-6 py-2 rounded-xl ${unit === 'lb' ? 'bg-transparent' : 'bg-transparent'}`}
          >
            <Text className={`text-sm font-medium ${unit === 'lb' ? 'text-white' : 'text-white'}`}>
              Pound
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => handleUnitChange('kg')}
            className={`px-6 py-2 rounded-xl ${unit === 'kg' ? 'bg-white' : 'bg-transparent'}`}
          >
            <Text className={`text-sm font-bold ${unit === 'kg' ? 'text-black' : 'text-white'}`}>
              Kilogram
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Weight Picker */}
      <View className="flex-1 justify-center items-center">
        <View style={{ height: VISIBLE_ITEMS * ITEM_HEIGHT }} className="relative w-full">
          <View className="absolute left-0 right-0 top-1/2 -translate-y-1">
            <View className="flex-row justify-center items-center">
              <View className="flex-1 space-y-8">
                {Array.from({ length: 15 }).map((_, i) => (
                  <View
                    key={`left-${i}`}
                    className="h-0.5 bg-blue-600"
                    style={{ 
                      width: i % 5 === 0 ? 40 : 24,
                      opacity: i % 5 === 0 ? 1 : 0.9,
                      marginLeft: 'auto'
                    }}
                  />
                ))}
              </View>
              <View className="w-24" />
              <View className="flex-1 space-y-8">
                {Array.from({ length: 15 }).map((_, i) => (
                  <View
                    key={`right-${i}`}
                    className="h-0.5 bg-blue-600"
                    style={{ 
                      width: i % 5 === 0 ? 40 : 24,
                      opacity: i % 5 === 0 ? 1 : 0.9,
                    }}
                  />
                ))}
              </View>
            </View>
          </View>
          
          <ScrollView
            ref={scrollViewRef}
            showsVerticalScrollIndicator={false}
            onMomentumScrollEnd={onScroll}
            onScrollEndDrag={onScroll}
            snapToInterval={ITEM_HEIGHT}
            decelerationRate="fast"
            contentContainerStyle={{
              paddingTop: (VISIBLE_ITEMS - 1) * ITEM_HEIGHT / 2,
              paddingBottom: (VISIBLE_ITEMS - 1) * ITEM_HEIGHT / 2,
            }}
            onLayout={() => {
              const initialIndex = weights.indexOf(selectedGoalWeight);
              scrollViewRef.current?.scrollTo({
                y: initialIndex * ITEM_HEIGHT,
                animated: false,
              });
            }}
          >
            {weights.map((weight, index) => renderWeightItem(weight, index))}
          </ScrollView>
        </View>
      </View>

      {/* Buttons */}
      <OnboardingButtons
        onContinue={handleContinue}
        onSkip={onNext}
        canContinue={true}
        showSkip={false}
      />
    </View>
  );
}
