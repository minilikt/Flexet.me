import React, { useState } from 'react';
import { View, TextInput, Button, Text } from 'react-native';
import { supabase } from '../../lib/supabase';
import { Redirect } from 'expo-router';

export default function SignUpScreen() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'form' | 'otp'>('form');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [redirect, setRedirect] = useState(false);
  const handleSignUp = async () => {
    setLoading(true);
    setError('');
    setSuccess('');
    // Register user with email, password, and username (as metadata)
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
      setStep('otp');
    }
    setLoading(false);
  };

  const handleVerifyOtp = async () => {
    setLoading(true);
    setError('');
    setSuccess('');
    // Verify the email confirmation code
    const { error } = await supabase.auth.verifyOtp({ email, token: otp, type: 'email' });
    if (error) setError(error.message);
    else {
      setSuccess('Sign up successful! You can now sign in.');
      setRedirect(true);
    }
    setLoading(false);
  };
  if (redirect) {
  return <Redirect href="/(auth)/OnboardingScreen" />;
}
  return (
    <View style={{ padding: 20 }}>
      {step === 'form' ? (
        <>
          <TextInput
            placeholder="Username"
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
            style={{ marginBottom: 10, borderWidth: 1, padding: 8 }}
          />
          <TextInput
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
            style={{ marginBottom: 10, borderWidth: 1, padding: 8 }}
          />
          <TextInput
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            style={{ marginBottom: 10, borderWidth: 1, padding: 8 }}
          />
          {error ? <Text style={{ color: 'red' }}>{error}</Text> : null}
          {success ? <Text style={{ color: 'green' }}>{success}</Text> : null}
          <Button
            title={loading ? 'Signing up...' : 'Sign Up'}
            onPress={handleSignUp}
            disabled={loading || !username || !email || !password}
          />
        </>
      ) : (
        <>
          <Text>Enter the code sent to your email</Text>
          <TextInput
            placeholder="6-digit code"
            value={otp}
            onChangeText={setOtp}
            keyboardType="number-pad"
            style={{ marginBottom: 10, borderWidth: 1, padding: 8, marginTop: 10 }}
            maxLength={6}
          />
          {error ? <Text style={{ color: 'red' }}>{error}</Text> : null}
          {success ? <Text style={{ color: 'green' }}>{success}</Text> : null}
          <Button
            title={loading ? 'Verifying...' : 'Verify Code'}
            onPress={handleVerifyOtp}
            disabled={loading || otp.length < 6}
          />
        </>
      )}
    </View>
  );
}
