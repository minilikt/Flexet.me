import { useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useRouter } from 'expo-router';

export default function AuthRedirect() {
  const router = useRouter();

  useEffect(() => {
    const checkOnboarding = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.replace('/(auth)/SignInScreen');
        return;
      }
      // Check if onboarding questions are answered
      const hasOnboarding = user.user_metadata?.onboarding_q1 && user.user_metadata?.onboarding_q2;
      if (!hasOnboarding) {
        router.replace('/(auth)/OnboardingScreen');
      } else {
        router.replace('/(tabs)/index');
      }
    };
    checkOnboarding();
  }, [router]);

  return null;
}
