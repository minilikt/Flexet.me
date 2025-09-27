import React from "react";
import { View, Text } from "react-native";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Svg, Path } from "react-native-svg";
import { useTheme, getThemeStyles } from "@/lib/ThemeContext";

export interface ExerciseCardData {
  id: string;
  title: string;
  day: string;
  duration: string;
  exerciseCount: string;
  tut: string;
  calories: string;
  completed?: boolean;
}
interface ExerciseCardProps extends ExerciseCardData {
  onPress?: () => void;
  className?: string;
}

export const ExerciseCard: React.FC<ExerciseCardProps> = ({
  title,
  day,
  duration,
  exerciseCount,
  tut,
  calories,
  completed = false,
  onPress,
  className
}) => {
  const { isDarkMode } = useTheme();
  const theme = getThemeStyles(isDarkMode);

  return (
    <Card
      className={className}
      style={{ backgroundColor: theme.card, borderColor: theme.border }}
      onTouchEnd={onPress} // or wrap with Pressable/Button
    >
      <CardHeader>
        <Text style={{ color: theme.text, fontSize: 18, fontWeight: "600", flex: 1 }}>
          {title}
        </Text>

        {completed && (
          <View className="w-6 h-6 items-center justify-center ml-2">
            <Svg width={24} height={24} viewBox="0 0 20 21" fill="none">
              <Path
                d="M10.0003 2.27197C5.40866 2.27197 1.66699 6.01364 1.66699 10.6053C1.66699 15.197 5.40866 18.9386 10.0003 18.9386C14.592 18.9386 18.3337 15.197 18.3337 10.6053C18.3337 6.01364 14.592 2.27197 10.0003 2.27197ZM13.9837 8.68864L9.25866 13.4136C9.14199 13.5303 8.98366 13.597 8.81699 13.597C8.65033 13.597 8.49199 13.5303 8.37533 13.4136L6.01699 11.0553C5.77533 10.8136 5.77533 10.4136 6.01699 10.172C6.25866 9.93031 6.65866 9.93031 6.90033 10.172L8.81699 12.0886L13.1003 7.80531C13.342 7.56364 13.742 7.56364 13.9837 7.80531C14.2253 8.04697 14.2253 8.43864 13.9837 8.68864Z"
                fill="#0070F0"
              />
            </Svg>
          </View>
        )}
      </CardHeader>

      <CardContent>
        <View className="flex-row justify-between">
          <View>
            <Text style={{ color: theme.textSecondary }}>Day</Text>
            <Text style={{ color: theme.text }}>{day}</Text>
          </View>
          <View>
            <Text style={{ color: theme.textSecondary }}>Duration</Text>
            <Text style={{ color: theme.text }}>{duration} sec</Text>
          </View>
          <View>
            <Text style={{ color: theme.textSecondary }}>Sets</Text>
            <Text style={{ color: theme.text }}>{exerciseCount}</Text>
          </View>
        </View>

        <View className="flex-row justify-between mt-2">
          <View>
            <Text style={{ color: theme.textSecondary }}>TUT Accuracy</Text>
            <Text style={{ color: "#0070F0" }}>{tut}</Text>
          </View>
          <View>
            <Text style={{ color: theme.textSecondary }}>Calories</Text>
            <Text style={{ color: "#FF6B35" }}>{calories}</Text>
          </View>
        </View>
      </CardContent>

      {completed && (
        <CardFooter>
          <View className="flex-row items-center">
            <View className="w-2 h-2 rounded-full bg-[#0070F0] mr-2" />
            <Text style={{ color: "#0070F0" }}>Completed</Text>
          </View>
        </CardFooter>
      )}
    </Card>
  );
};
