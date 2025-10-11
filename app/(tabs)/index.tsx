import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getThemeStyles, useTheme } from '@/lib/ThemeContext';
import Header from '@/components/Home/header';
import TodayActivitySection from '@/components/Home/TodayActivitySection';
import ActionCardsSection from '@/components/Home/ActionCardsSection';
import WeeklyActivitySection from '@/components/Home/WeeklyActivitySection';
import GymsSection from '@/components/Home/GymSection';

import { supabase } from "@/lib/supabase";
import { Link } from 'expo-router';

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

export default function HomePage({
  data = MOCK_DATA,
  className,
}: HomePageProps) {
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
          <Link href="/example" style={{ marginTop: 8 }}>example page</Link>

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
          <WeeklyActivitySection data={data.weeklyActivity} />

          {/* Gyms Near You */}
          <GymsSection gyms={data.gyms} onGymPress={(gymId) => {console.log('Gym pressed:', gymId);}} />
        </View>
      </ScrollView>
    </SafeAreaView>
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

        <MiniChart />
      </View>
    </View>
  );
}

// Mini Chart Component
function MiniChart() {
  return (
    <View className="h-4 items-center justify-center">
      <View className="w-10 h-2 bg-primary/60 rounded-full" />
    </View>
  );
}



