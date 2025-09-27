import React from "react";
import { View, Text } from "react-native";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { getThemeStyles, useTheme } from "@/lib/ThemeContext";

interface DayButtonProps {
  day: string;
  isActive?: boolean;
  onPress?: () => void;
  className?: string;
}

const DayButton: React.FC<DayButtonProps> = ({
  day,
  isActive = false,
  onPress,
  className,
}) => {
  const { isDarkMode } = useTheme();
  const styles = getThemeStyles(isDarkMode);

  return (
    <Button
      onPress={onPress}
      variant="ghost" // you can choose another variant if you want
      size="sm"
      className={cn(
        "p-1 rounded-[9px] min-w-[22px] min-h-[22px]",
        isActive ? "bg-[#2196F3]" : "bg-[#D9ECFC]",
        className
      )}
      style={{ backgroundColor: styles.background }}
    >
      <View className="flex-row items-center justify-center w-full">
        <Text className="text-center font-bold text-[14px] text-black">
          {day}
        </Text>
      </View>
    </Button>
  );
};

export default DayButton;
