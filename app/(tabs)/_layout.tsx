import { Tabs } from 'expo-router';
import { Icon } from '@/components/ui/icon';
import { Home as HomeIcon, User as UserIcon, Dumbbell as DumbbellIcon } from 'lucide-react-native';
import AuthGuard from '../AuthGuard';

export default function TabsLayout() {
  return (
    <AuthGuard>
      <Tabs>
        <Tabs.Screen
          name="index"
          options={{
            title: 'Home',
            tabBarIcon: ({ color, size }) => <Icon as={HomeIcon} color={color} size={size} />,
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: 'Profile',
            tabBarIcon: ({ color, size }) => <Icon as={UserIcon} color={color} size={size} />,
          }}
        />
        <Tabs.Screen
          name="workout"
          options={{
            title: 'Workout',
            tabBarIcon: ({ color, size }) => <Icon as={DumbbellIcon} color={color} size={size} />,
          }}
        />
      </Tabs>
    </AuthGuard>
  );
}
