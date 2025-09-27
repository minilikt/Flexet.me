import * as React from 'react';
import { useLanguage } from '@/lib/language';
import { Button, View } from 'react-native';

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();
  return (
    <View className='flex-row gap-2 items-center justify-center m-8'>
      <Button
        title="English"
        onPress={() => setLanguage('en')}
        color={language === 'en' ? '#007AFF' : undefined}
      />
      <Button
        title="አማርኛ"
        onPress={() => setLanguage('am')}
        color={language === 'am' ? '#007AFF' : undefined}
      />
    </View>
  );
}
