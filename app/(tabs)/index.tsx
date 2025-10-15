import React, { useState, useEffect } from 'react';
import { Modal } from 'react-native';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getThemeStyles, useTheme } from '@/lib/ThemeContext';
import Header from '@/components/Home/header';
import TodayActivitySection from '@/components/Home/TodayActivitySection';
import ActionCardsSection from '@/components/Home/ActionCardsSection';
import WeeklyActivitySection from '@/components/Home/WeeklyActivitySection';
import WorkoutBottomSheet from '@/components/OptionsWithDrawer';
import GymsSection from '@/components/Home/GymSection';

import { supabase } from "@/lib/supabase";
import { Link } from 'expo-router';
import { Card } from '@/components/ui/card';
import { X } from 'lucide-react-native';

// Mock data for the component
const MOCK_DATA = {
  user: {
    name: '',
    avatar: 'https://api.builder.io/api/v1/image/assets/TEMP/c51b93a9c1d87f5900c3ef61952d1f593099c134?width=96',
    greeting: 'Good morning.',
  },
  todayActivity: {
    date: '2025 Jan 25',
    progress: 65,
    calories: {
      value: 1200,
      unit: 'kcal',
    },
    activeHours: {
      value: 8,
      unit: 'hr',
    },
    workouts: {
      value: 22,
      unit: '', // Add unit if needed, or leave as empty string
    },
    goalProgress: {
      value: 55,
      unit: '%',
    },
  },
  streak: {
    current: 11,
    target: 10,
    remaining: 3,
    weeklyProgress: ['active', 'active', 'active', 'today', 'future', 'future', 'future'] as ('active' | 'today' | 'future')[],
  },
  actionCards: [
    {
      id: '1',
      title: 'Next Workout',
      subtitle: 'Today at 2:45 PM',
      buttonText: 'Start',
      buttonColor: '#259CD5',
    },
    {
      id: '2',
      title: 'Book GYM',
      subtitle: 'Nearest Gym',
      buttonText: 'Book',
      buttonColor: '#FFF',
      buttonTextColor: '#2196F3',
    },
    {
      id: '3',
      title: 'Find Trainer',
      subtitle: 'AI matched trainer',
      buttonText: 'Find',
      buttonColor: '#FFF',
      buttonTextColor: '#2196F3',
    },
    {
      id: '4',
      title: 'Log Activities',
      subtitle: 'Challenges and Manual',
      buttonText: 'Start',
      buttonColor: '#FFF',
      buttonTextColor: '#2196F3',
    },
  ],
  weeklyActivity: {
    days: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
    activeStates: [true, false, false, true, false, false, true],
  },
  gyms: [
    {
      id: '1',
      name: 'GymFit',
      address: 'Starowiślna 12',
      hours: '10:00 AM – ⁠11:00 PM',
      distance: '250 meters',
      rating: 5.0,
    },
    {
      id: '2',
      name: 'Lotus',
      address: 'Starowiślna 12',
      hours: '24/7',
      distance: '630 meters',
      rating: 5.0,
    },
  ],
};

interface HomePageProps {
  data?: typeof MOCK_DATA;
  className?: string;
}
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
export default function HomePage({
  data = MOCK_DATA,
  className,
}: HomePageProps) {
  const [workoutModalVisible, setWorkoutModalVisible] = useState(false);
  const { isDarkMode } = useTheme();
  const theme = getThemeStyles(isDarkMode);
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const fetchUserName = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      // Prefer name from auth user metadata
      if (user.user_metadata?.name) setUserName(user.user_metadata.name);
      else if (user.email) setUserName(user.email);
      else setUserName('User');
    };
    fetchUserName();
  }, []);
  const items = [
    { label: "Day", value: "2" },
    { label: "Duration", value: "Normal" },
    { label: "Condition", value: "Good" },
  ];
  const durations = [
    { label: "Short", desc: "About 25mins" },
    { label: "A bit short", desc: "About 40mins" },
    { label: "Normal", desc: "About 49mins" },
    { label: "A bit long", desc: "About 60mins" },
    { label: "Long", desc: "About 75mins" },
    { label: "Very long", desc: "About 100mins" },
  ];
  // Drawer content for each option
  function renderDrawerContent(label: string, setVisible: (v: boolean) => void) {
    if (label === "Day") {
      return (
        <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0 }}>
          <View className="bg-black rounded-t-3xl px-6 pt-8 pb-10 border-t border-blue-400/20 top-7">
            {/* Header */}
            <View className="flex-row justify-between items-center mb-3">
              <Text className="text-white text-2xl font-bold w-[75%] leading-8">
                Which workout{"\n"}do you want to start with?
              </Text>
              <TouchableOpacity onPress={() => setVisible(false)}>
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
                  className="flex-row bg-[rgba(0,51,153,0.45)] border border-blue-400/20 rounded-2xl p-4 mb-4 shadow-md shadow-blue-700/30"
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
              // onPress={}
              className="bg-blue-500 py-3 rounded-2xl mt-6 mb-2 shadow-md shadow-blue-600/50"
              activeOpacity={0.9}
            >
              <Text className="text-black text-lg font-semibold text-center">
                Select
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      );
    } else if (label === "Duration") {
      return (
        <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0 }}>

         <View className="bg-black rounded-t-3xl px-6 pt-8 pb-10 border-t border-blue-400/20">
      {/* Header */}
      <View className="flex-row justify-between items-center mb-3">
        <Text className="text-white text-2xl font-bold">Workout Duration</Text>
        <TouchableOpacity onPress={() => setVisible(false)}>
          <X size={26} color="white" />
        </TouchableOpacity>
      </View>

      <Text className="text-gray-400 text-sm mb-5">
        Set duration time to adjust workout load.
      </Text>

      {/* Duration options */}
      <View>
        {durations.map((item, index) => (
          <TouchableOpacity
            key={index}
            className="bg-[rgba(0,51,153,0.45)] border border-blue-400/20 rounded-2xl p-4 mb-4 shadow-md shadow-blue-700/30"
            activeOpacity={0.8}
          >
            <View className="flex-row justify-between items-center">
              <Text className="text-white text-base font-semibold">
                {item.label}
              </Text>
              <Text className="text-gray-300 text-sm">{item.desc}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </View>
    </View>
      );
    } else if (label === "Condition") {
      return (
        <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0 }}>
         <View className="bg-black rounded-t-3xl px-6 pt-8 pb-10 border-t border-blue-400/20">
      {/* Header */}
      <View className="flex-row justify-between items-center mb-3">
        <Text className="text-white text-2xl font-bold">Workout Duration</Text>
        <TouchableOpacity onPress={() => setVisible(false)}>
          <X size={26} color="white" />
        </TouchableOpacity>
      </View>

      <Text className="text-gray-400 text-sm mb-5">
        Set duration time to adjust workout load.
      </Text>

      {/* Duration options */}
      <View>
        {durations.map((item, index) => (
          <TouchableOpacity
            key={index}
            className="bg-[rgba(0,51,153,0.45)] border border-blue-400/20 rounded-2xl p-4 mb-4 shadow-md shadow-blue-700/30"
            activeOpacity={0.8}
          >
            <View className="flex-row justify-between items-center">
              <Text className="text-white text-base font-semibold">
                {item.label}
              </Text>
              <Text className="text-gray-300 text-sm">{item.desc}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </View>
    </View>
      );
    }
    return null;
  }
  // Handler for day press
  const handleDayPress = () => {
    setWorkoutModalVisible(true);
  };

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: theme.background }}
      className={className}
    >
      <ScrollView
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <View style={{ paddingHorizontal: 16, gap: 36, paddingTop: 16 }}>
          {/* Header */}
          <Header
            user={{ name: userName || 'User', avatar: data?.user?.avatar || '', greeting: data?.user?.greeting || '' }}
          />
          {/* options */}
          {/* Options with modal drawer */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="px-4 m-5"
            contentContainerStyle={{ alignItems: "center" }}
          >
            {items.map((item, index) => (
              <OptionWithDrawer
                key={index}
                label={item.label}
                value={item.value}
                drawerContent={(setVisible) => renderDrawerContent(item.label, setVisible)}
              />
            ))}
          </ScrollView>

          {/* Today's Activity */}
          <TodayActivitySection data={data.todayActivity} />

          {/* Streak Tracker */}
          {/* <StreakSection data={data.streak} /> */}

          {/* Action Cards Carousel */}
          <ActionCardsSection
            cards={data.actionCards}
            onCardPress={(cardId) => {console.log('Action card pressed:', cardId);}}
          />

          {/* Weekly Activity */}
          <WeeklyActivitySection
            data={data.weeklyActivity}
            onDayPress={handleDayPress}
          />

          {/* Workout Modal Drawer */}
          <WorkoutBottomSheet
            isVisible={workoutModalVisible}
            onClose={() => setWorkoutModalVisible(false)}
            onSelect={() => setWorkoutModalVisible(false)}
          />

          {/* Gyms Near You */}
          <GymsSection gyms={data.gyms} onGymPress={(gymId) => {console.log('Gym pressed:', gymId);}} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// OptionWithDrawer component (top-level, outside HomePage)
type OptionWithDrawerProps = {
  label: string;
  value?: string;
  drawerContent: (setVisible: (v: boolean) => void) => React.ReactNode;
};
function OptionWithDrawer({ label, value, drawerContent }: OptionWithDrawerProps) {
  const [visible, setVisible] = useState(false);
  return (
    <View className="flex-row items-center mr-3">
      <TouchableOpacity
        className="bg-blue-600 rounded-full px-4 py-2 shadow-md shadow-blue-500/50"
        activeOpacity={0.8}
        onPress={() => setVisible(true)}
      >
        <Text className="text-white font-bold">{label}</Text>
      </TouchableOpacity>
      {value ? (
        <TouchableOpacity
          className="rounded-full px-4 py-2 ml-1 shadow-md shadow-blue-500/50"
          activeOpacity={0.8}
          onPress={() => setVisible(true)}
        >
          <Text className="text-white font-bold">{value}</Text>
        </TouchableOpacity>
      ) : null}
      <Modal
        visible={visible}
        animationType="slide"
        transparent
        onRequestClose={() => setVisible(false)}
      >
        <TouchableOpacity style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.4)' }} onPress={() => setVisible(false)} />
        {drawerContent(setVisible)}
      </Modal>
    </View>
  );
}



// Activity Card Component
interface ActivityCardProps {
  title: string;
  value: string;
  icon: string;
}

function ActivityCard({ title, value, icon }: ActivityCardProps) {
  const { isDarkMode } = useTheme();
  const theme = getThemeStyles(isDarkMode);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: theme.card,
        borderRadius: 12,
        padding: 16,
        shadowColor: theme.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.66,
        shadowRadius: 11.1,
        elevation: 11,
      }}
    >
      <View style={{ gap: 8 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <View
            style={{
              backgroundColor: theme.surface,
              borderRadius: 8,
              padding: 8,
              borderWidth: 1,
              borderColor: theme.accent + '99', // semi-transparent accent
            }}
          >
            <Text style={{ fontSize: 16 }}>{icon}</Text>
          </View>
          <Text
            style={{
              color: theme.textSecondary,
              fontSize: 10,
              fontWeight: '600',
              flex: 1,
            }}
          >
            {title}
          </Text>
        </View>

        <Text
          style={{
            color: theme.text,
            fontSize: 18,
            fontWeight: '600',
            textAlign: 'center',
          }}
        >
          {value}
        </Text>

        {/* <MiniChart /> */}
      </View>
    </View>
  );
}

// Mini Chart Component
  function renderDrawerContent(label: string) {
    if (label === "Day") {
      return (
        <ScrollView style={{ maxHeight: '80%' }} contentContainerStyle={{ flexGrow: 1, justifyContent: 'flex-end' }}>
          <View className="bg-black rounded-t-3xl px-6 pt-8 pb-10 border-t border-blue-400/20">
            {/* Header */}
            <View className="flex-row justify-between items-center mb-3">
              <Text className="text-white text-2xl font-bold w-[75%] leading-8">
                Which workout{"\n"}do you want to start with?
              </Text>
              <TouchableOpacity onPress={() => {}}>
                <X size={26} color="white" />
              </TouchableOpacity>
            </View>

            <Text className="text-gray-400 text-sm mb-5">
              Start with a workout that fits your weekly plan!
            </Text>

            {/* Workout list */}
            <ScrollView showsVerticalScrollIndicator={false} style={{ maxHeight: 250 }}>
              {workouts.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  className="flex-row bg-[rgba(0,51,153,0.45)] border border-blue-400/20 rounded-2xl p-4 mb-4 shadow-md shadow-blue-700/30"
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
              // onPress={}
              className="bg-blue-500 py-3 rounded-2xl mt-6 mb-2 shadow-md shadow-blue-600/50"
              activeOpacity={0.9}
            >
              <Text className="text-black text-lg font-semibold text-center">
                Select
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      );
    } else if (label === "Duration") {
      return (
        <ScrollView style={{ maxHeight: '80%' }} contentContainerStyle={{ flexGrow: 1, justifyContent: 'flex-end' }}>
          <View style={{ padding: 24 }}>
            <Text style={{ fontSize: 20, fontWeight: 'bold' }}>Duration Details</Text>
            <Text style={{ marginTop: 12 }}>Here you can adjust the workout duration and see recommendations for different session lengths.</Text>
            <View style={{ marginTop: 16 }}>
              <Text>Short: 20-30 min</Text>
              <Text>Normal: 45-60 min</Text>
              <Text>Long: 90+ min</Text>
            </View>
          </View>
        </ScrollView>
      );
    } else if (label === "Condition") {
      return (
        <ScrollView style={{ maxHeight: '80%' }} contentContainerStyle={{ flexGrow: 1, justifyContent: 'flex-end' }}>
          <View style={{ padding: 24 }}>
            <Text style={{ fontSize: 20, fontWeight: 'bold' }}>Condition Details</Text>
            <Text style={{ marginTop: 12 }}>Set your current condition to get personalized workout suggestions.</Text>
            <View style={{ marginTop: 16 }}>
              <Text>Good: Ready for intense training</Text>
              <Text>Average: Moderate session recommended</Text>
              <Text>Tired: Light or recovery session</Text>
            </View>
          </View>
        </ScrollView>
      );
    }
    return null;
  }



