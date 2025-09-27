import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { LanguageToggle } from '../../components/language-toggle';
import { supabase } from '../../lib/supabase';
import { translations } from '@/lib/translations';
import { useLanguage } from '@/lib/language';

export default function HomeTab() {
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchName = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      const { data } = await supabase
        .from('onboarding_answers')
        .select('user_id')
        .eq('user_id', user.id)
        .single();
      // Try to get username from user_metadata, fallback to email prefix
      let username = user.user_metadata?.username;
      if (!username) {
        username = user.email ? user.email.split('@')[0] : 'User';
      }
      setName(username);
      setLoading(false);
    };
    fetchName();
  }, []);
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <LanguageToggle />
      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <Text style={{ fontSize: 22, fontWeight: 'bold' }}>{t.welcome}, {name}!</Text>
      )}
    </View>
  );
}
