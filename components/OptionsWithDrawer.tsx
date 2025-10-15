import React from "react";
import { View, Text, TouchableOpacity, ScrollView, Modal } from "react-native";
import { X } from "lucide-react-native";

const workouts = [
  {
    day: "Day 1",
    muscles: [
      { name: "Back", icon: "💪" },
      { name: "Chest", icon: "🏋️‍♂️" },
      { name: "Shoulder", icon: "🤸‍♂️" },
    ],
  },
  {
    day: "Day 2",
    muscles: [
      { name: "Leg", icon: "🦵" },
      { name: "Biceps", icon: "💪" },
      { name: "Triceps", icon: "🫱" },
    ],
  },
  {
    day: "Day 3",
    muscles: [
      { name: "Back", icon: "💪" },
      { name: "Chest", icon: "🏋️‍♂️" },
      { name: "Shoulder", icon: "🤸‍♂️" },
    ],
  },
  {
    day: "Day 4",
    muscles: [
      { name: "Leg", icon: "🦵" },
      { name: "Biceps", icon: "💪" },
      { name: "Triceps", icon: "🫱" },
    ],
  },
];

interface WorkoutBottomSheetProps {
  isVisible: boolean;
  onClose: () => void;
  onSelect: () => void;
}

export default function WorkoutBottomSheet({
  isVisible,
  onClose,
  onSelect,
}: WorkoutBottomSheetProps) {
  if (!isVisible) return null;
  return (
    <Modal
      visible={isVisible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <TouchableOpacity style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.4)' }} activeOpacity={1} onPress={onClose} />
      <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0 }}>
        <View className="bg-black rounded-t-3xl px-6 pt-8 pb-10 border-t border-blue-400/20">
          {/* Header */}
          <View className="flex-row justify-between items-center mb-3">
            <Text className="text-white text-2xl font-bold w-[75%] leading-8">
              Which workout{"\n"}do you want to start with?
            </Text>
            <TouchableOpacity onPress={onClose}>
              <X size={26} color="white" />
            </TouchableOpacity>
          </View>

          <Text className="text-gray-400 text-sm mb-5">
            Start with a workout that fits your weekly plan!
          </Text>

          {/* Workout list */}
          <ScrollView showsVerticalScrollIndicator={false}>
            {workouts.map((item, index) => (
              <TouchableOpacity
                key={index}
                className="bg-[rgba(0,51,153,0.45)] border border-blue-400/20 rounded-2xl p-4 mb-4 shadow-md shadow-blue-700/30"
                activeOpacity={0.8}
              >
                <Text className="text-white text-lg font-semibold mb-2">
                  {item.day}
                </Text>

                <View className="flex-row justify-start items-center">
                  {item.muscles.map((muscle, i) => (
                    <View key={i} className="items-center mr-5">
                      <Text className="text-2xl mb-1">{muscle.icon}</Text>
                      <Text className="text-white text-xs font-medium">
                        {muscle.name}
                      </Text>
                    </View>
                  ))}
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Select button */}
          <TouchableOpacity
            onPress={onSelect}
            className="bg-blue-500 py-3 rounded-2xl mt-6 mb-2 shadow-md shadow-blue-600/50"
            activeOpacity={0.9}
          >
            <Text className="text-black text-lg font-semibold text-center">
              Select
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}
