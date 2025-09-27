import React from "react";
import { Text, View } from "react-native";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { getThemeStyles, useTheme } from "@/lib/ThemeContext";

interface CategoryButtonProps {
  icon: React.ReactNode;
  label: string;
  isActive?: boolean;
  onPress?: () => void;
  className?: string;
}

const CategoryButton: React.FC<CategoryButtonProps> = ({
  icon,
  label,
  isActive = false,
  onPress,
  className,
}) => {
  const { isDarkMode } = useTheme();
  const styles = getThemeStyles(isDarkMode);

  return (
    <Button
      onPress={onPress}
      variant="ghost"
      size="sm"
      className={cn(
        "flex-1 p-1 rounded-[4px] flex-row items-center gap-1",
        isActive ? "bg-[#0070F0]" : "",
        className
      )}
      style={{
        backgroundColor: isActive ? "#0070F0" : styles.background,
      }}
    >
      <View className="flex-row items-center gap-1 flex-1">
        {icon}
        <Text
          className="flex-1 text-[9px] font-normal"
          style={{ color: styles.text }}
        >
          {label}
        </Text>
      </View>
    </Button>
  );
};

export default CategoryButton;
