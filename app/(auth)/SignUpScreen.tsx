import React, { useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useRouter } from 'expo-router';
import { SignUpForm } from '../../components/sign-up-form';
import { View } from 'react-native';

export default function SignUpScreen() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const router = useRouter();

  const handleSignUp: () => Promise<void> = async () => {
    setLoading(true);
    setError('');
    setSuccess('');
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { username },
      },
    });
    if (error) setError(error.message);
    else {
      setSuccess('Check your email for the confirmation code!');
      router.push({ pathname: '/(auth)/verify-email', params: { email } });
    }
    setLoading(false);
  };

  return (
    <View className='items-center justify-center flex-1 bg-black '>

    <SignUpForm
      username={username}
      email={email}
      password={password}
      onUsernameChange={setUsername}
      onEmailChange={setEmail}
      onPasswordChange={setPassword}
      onSubmit={handleSignUp}
      loading={loading}
      error={error}
      success={success}
      onNavigateToSignIn={() => router.replace('/(auth)/SignInScreen')}
      />
      </View>
  );
}
