
import { Link } from 'expo-router';
import { View, Text } from 'react-native';

export default function IndexScreen() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Welcome</Text>
      <Link href="/(tabs)/index">
        <Text style={{ color: 'blue', margin: 8 }}>Go to Tabs</Text>
      </Link>
      <Link href="/(auth)/SignInScreen">
        <Text style={{ color: 'blue', margin: 8 }}>Sign In</Text>
      </Link>
      <Link href="/(auth)/SignUpScreen">
        <Text style={{ color: 'blue', margin: 8 }}>Sign Up</Text>
      </Link>
      <Link href="/(staff)/index">
        <Text style={{ color: 'blue', margin: 8 }}>Staff Area</Text>
      </Link>
    </View>
  );
}
