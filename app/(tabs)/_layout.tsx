import { Tabs } from 'expo-router';
import { ChartBar, GitGraph } from 'lucide-react-native';
import React from 'react';
import { Image, View } from 'react-native';
import { icons } from '@/constants/icons';
import AuthGuard from '../AuthGuard';


export default function TabLayout() {
function TabIcon({ focused, icon, title }: any) {
  if (focused) {
    return (
      <View>
        <Image source={icon} tintColor="#2196F3" className="size-5" />
      </View>
    );
  }

  return (
    <View
      style={{
      width: '100%',
      height: '100%',
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 16,
      borderRadius: 999,
      padding: 8,
      }}
    >
      <Image source={icon} tintColor="#A8B5DB" style={{ width: 20, height: 20 }} />
    </View>
  );
}
  return (
    <AuthGuard>
   <Tabs
      screenOptions={{
        tabBarShowLabel: false,
        tabBarItemStyle: {
          width: "100%",
          height: "100%",
          justifyContent: "center",
          alignItems: "center",
        },
        tabBarStyle: {
          backgroundColor: "#0F0D23",
          borderRadius: 50,
          marginHorizontal: 20,
          marginBottom: 36,
          height: 52,
          position: "absolute",
          overflow: "hidden",
          borderWidth: 1,
          borderColor: "#0F0D23",
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "index",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon={icons.home} title="Home" />
          ),
        }}
      />

      <Tabs.Screen
        name="activity"
        options={{
          title: "Activity",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon={icons.activity} title="Activity" />
          ),
        }}
      />

      <Tabs.Screen
        name="workout"
        options={{
          title: "Dumbell",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon={icons.dumbell} title="Dumbbell" />
          ),
        }}
      />

      <Tabs.Screen
        name="analytics"
        options={{
          title: "Analytics",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <ChartBar color={focused ? "#2196F3" : "#A8B5DB"} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon={icons.profile} title="Profile" />
          ),
        }}
      />
    </Tabs>
    </AuthGuard>
  );
}
