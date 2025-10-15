import { View } from 'react-native';
import { SignInForm } from '../../components/sign-in-form';

export default function SignInScreen() {
  return (
    <View className='bg-black items-center justify-center flex-1'>
      <SignInForm />
    </View>
  );
}
