import React from 'react';
import { View, Image } from 'react-native';
import { useTheme, getThemeStyles } from '@/lib/ThemeContext';

interface ExerciseImageProps {
  uri: string;
  isTablet?: boolean;
}

const ExerciseImage: React.FC<ExerciseImageProps> = React.memo(({ uri, isTablet = false }) => {
  const { isDarkMode } = useTheme();
  const styles = getThemeStyles(isDarkMode);
  const size = isTablet ? 280 : 256;

  return (
    <View className="relative items-center justify-center" style={{ width: size, height: size }}>
      <View className="overflow-hidden" style={{ width: size, height: size, borderRadius: 24 }}>
        <Image source={{ uri }} style={{ width: '100%', height: '100%', backgroundColor: styles.card }} resizeMode="cover" />
      </View>

      <View className="absolute inset-0" style={{ width: size, height: size, borderRadius: 24, shadowColor: styles.primary, shadowOffset: { width: 0, height: 0 }, shadowOpacity: isDarkMode ? 0.65 : 0.4, shadowRadius: 12, elevation: 12 }} />

      <View className="absolute inset-0" style={{ width: size, height: size, borderRadius: 24, borderWidth: 1, borderColor: styles.primary, opacity: isDarkMode ? 0.3 : 0.2 }} />
    </View>
  );
});

export default ExerciseImage;
