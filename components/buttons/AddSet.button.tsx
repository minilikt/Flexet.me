import React from "react";
import { View } from "react-native";
import { Text } from "@/components/ui/text";
import { Button } from "@/components/ui/button";
import { useTheme, getThemeStyles } from "@/lib/ThemeContext";

interface AddSetButtonProps {
  onAddSet?: () => void;
  isTablet?: boolean;
}

const AddSetButton: React.FC<AddSetButtonProps> = React.memo(
  ({ onAddSet, isTablet = false }) => {
    const { isDarkMode } = useTheme();
    const styles = getThemeStyles(isDarkMode);

    return (
      <Button
        onPress={onAddSet}
        className="relative h-14 rounded-2xl"
        style={{
          backgroundColor: styles.primary,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 0.8,
          shadowRadius: 33,
          elevation: 33,
        }}
        accessibilityLabel="Add a new set"
        accessibilityRole="button"
      >
        <View className="flex-row items-center gap-2">
          <Text
            className="font-bold"
            style={{ fontSize: isTablet ? 25 : 23, color: styles.primaryText }}
          >
            +
          </Text>
          <Text
            className="font-bold"
            style={{ fontSize: isTablet ? 17 : 15, color: styles.primaryText }}
          >
            Add a set
          </Text>
        </View>
      </Button>
    );
  }
);

export default AddSetButton;
