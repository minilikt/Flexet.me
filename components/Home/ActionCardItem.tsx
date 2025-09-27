import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useTheme, getThemeStyles } from '@/lib/ThemeContext';

interface ActionCardItemProps {
  card: {
    id: string;
    title: string;
    subtitle: string;
    buttonText?: string;
    buttonColor?: string;
    buttonTextColor?: string;
  };
  onPress?: () => void;
}

export default function ActionCardItem({ card, onPress }: ActionCardItemProps) {
  const { isDarkMode } = useTheme();
  const theme = getThemeStyles(isDarkMode);

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <View
        style={{
          width: 292,
          backgroundColor: theme.card,
          borderRadius: 12,
          padding: 24,
          marginRight: 16,
          shadowColor: theme.primary,
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 0.8,
          shadowRadius: 11.1,
          elevation: 11,
        }}
      >
        <View style={{ gap: 8 }}>
          <Text style={{ color: theme.text, fontSize: 18, fontWeight: '700' }}>
            {card.title}
          </Text>
          <Text style={{ color: theme.textSecondary, fontSize: 12, fontWeight: '500' }}>
            {card.subtitle}
          </Text>
        </View>

        {card.buttonText && (
          <View style={{ position: 'absolute', right: 24, top: 28 }}>
            <TouchableOpacity
              style={{
                backgroundColor: card.buttonColor || theme.primary,
                borderRadius: 999,
                paddingHorizontal: 12,
                paddingVertical: 4,
              }}
            >
              <Text
                style={{
                  color: card.buttonTextColor || theme.primaryText,
                  fontSize: 10,
                  fontWeight: '700',
                  textTransform: 'uppercase',
                  letterSpacing: 1,
                }}
              >
                {card.buttonText}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}
