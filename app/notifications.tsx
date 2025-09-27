import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  TextInput,
  useWindowDimensions,
} from 'react-native';
import { router } from 'expo-router';
import { ChevronLeft, User } from 'lucide-react-native';
import { useTheme, getThemeStyles } from '@/lib/ThemeContext';

export default function NotificationsScreen() {
  const { width: screenWidth } = useWindowDimensions();
  const isTablet = screenWidth > 768;
  const { isDarkMode } = useTheme();
  const styles = getThemeStyles(isDarkMode);
  const [notifications, setNotifications] = useState({
    dailyReminder: true,
    weeklyProgress: true,
    streakRanking: true,
    appUpdates: true,
    telegramOption: false,
    emailOption: true,
    muteAll: false,
  });

  const [reminderTime, setReminderTime] = useState('6:30 AM');

  const toggleNotification = (key: string) => {
    setNotifications(prev => ({
      ...prev,
      [key]: !prev[key as keyof typeof prev]
    }));
  };

  const ToggleSwitch = ({ value, onToggle }: any) => (
    <TouchableOpacity
      className={`w-12 h-6 rounded-full border-2 border-blue-500 ${
        value ? 'bg-transparent' : 'bg-black'
      } flex-row items-center px-1`}
      onPress={onToggle}
    >
      <View className={`w-4 h-4 rounded-full bg-white ${
        value ? 'ml-auto' : 'ml-0'
      }`} />
    </TouchableOpacity>
  );

  const NotificationItem = ({ title, value, onToggle }: any) => (
    <View
      className="rounded-2xl p-4 mb-4 flex-row items-center justify-between border"
      style={{
        backgroundColor: styles.card,
        borderColor: styles.border
      }}
    >
      <Text className="text-sm font-bold flex-1" style={{ color: styles.text }}>{title}</Text>
      <ToggleSwitch value={value} onToggle={onToggle} />
    </View>
  );

  const OptionToggle = ({ leftLabel, rightLabel, leftSelected, onToggle }: any) => (
    <View className="bg-black border border-blue-500 rounded-2xl p-4 mb-4 flex-row items-center justify-center">
      <TouchableOpacity
        className="flex-1 items-center"
        onPress={() => onToggle(true)}
      >
        <Text className={`text-sm font-bold ${leftSelected ? 'text-white' : 'text-gray-500'}`}>
          {leftLabel}
        </Text>
      </TouchableOpacity>
      
      <ToggleSwitch 
        value={!leftSelected} 
        onToggle={() => onToggle(!leftSelected)} 
      />
      
      <TouchableOpacity
        className="flex-1 items-center"
        onPress={() => onToggle(false)}
      >
        <Text className={`text-sm font-bold ${!leftSelected ? 'text-white' : 'text-gray-500'}`}>
          {rightLabel}
        </Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View className="flex-1" style={{ backgroundColor: styles.background }}>
      <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} backgroundColor={styles.background} />

      {/* Header */}
      <View className="flex-row items-center px-6 pt-12 pb-6">
        <TouchableOpacity onPress={() => router.back()} className="mr-4">
          <ChevronLeft size={24} color={styles.text} />
        </TouchableOpacity>
        <Text className="text-3xl font-bold flex-1 text-center mr-8" style={{ color: styles.text }}>
          Notification
        </Text>
      </View>

      <ScrollView
        className="flex-1 px-6"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 50,
          maxWidth: isTablet ? 600 : '100%',
          alignSelf: 'center',
          width: '100%'
        }}
      >
        {/* Workout Reminders */}
        <View className="mb-6">
          <Text className="text-sm font-bold mb-4" style={{ color: styles.text }}>
            workout Reminders
          </Text>
          
          <NotificationItem
            title="Daily reminder"
            value={notifications.dailyReminder}
            onToggle={() => toggleNotification('dailyReminder')}
          />

          {/* Set Timer */}
          <View className="mb-6">
            <Text className="text-white text-base mb-2">Set timer</Text>
            <View className="bg-black border border-blue-500 rounded-2xl p-4 flex-row items-center opacity-60">
              <User size={20} color="white" className="mr-4" />
              <TextInput
                className="flex-1 text-white text-base"
                value={reminderTime}
                onChangeText={setReminderTime}
                placeholder="6:30 AM"
                placeholderTextColor="#666"
              />
            </View>
          </View>
        </View>

        {/* Updates */}
        <View className="mb-6">
          <Text className="text-white text-sm font-bold mb-4">
            Updates
          </Text>
          
          <NotificationItem
            title="Weekly progress summaries"
            value={notifications.weeklyProgress}
            onToggle={() => toggleNotification('weeklyProgress')}
          />
          
          <NotificationItem
            title="Streak and Ranking"
            value={notifications.streakRanking}
            onToggle={() => toggleNotification('streakRanking')}
          />
        </View>

        {/* System */}
        <View className="mb-6">
          <Text className="text-white text-sm font-bold mb-4">
            System
          </Text>
          
          <NotificationItem
            title="App updates, news & challenges"
            value={notifications.appUpdates}
            onToggle={() => toggleNotification('appUpdates')}
          />
        </View>

        {/* Option */}
        <View className="mb-6">
          <Text className="text-white text-sm font-bold mb-4">
            Option
          </Text>
          
          <OptionToggle
            leftLabel="Telegram"
            rightLabel="Email"
            leftSelected={notifications.telegramOption}
            onToggle={(isTelegram: boolean) => toggleNotification('telegramOption')}
          />
          
          <NotificationItem
            title="Mute All"
            value={notifications.muteAll}
            onToggle={() => toggleNotification('muteAll')}
          />
        </View>
      </ScrollView>
    </View>
  );
}
