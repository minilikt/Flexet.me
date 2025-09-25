import React from 'react';
import { View, Text, Button, Alert } from 'react-native';
import { supabase } from '../../lib/supabase';
import { useRouter } from 'expo-router';

export default function ProfileTab() {
  const router = useRouter();

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) Alert.alert('Logout Error', error.message);
    else router.replace('/(auth)/SignInScreen');
  };

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Profile Tab</Text>
      <Button title="Logout" onPress={handleLogout} />
    </View>
  );
}
