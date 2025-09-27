import { Text, View } from "react-native";
import { Card, CardContent } from "../ui/card";
import { getThemeStyles, useTheme } from "@/lib/ThemeContext";

interface MetricCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  chart: React.ReactNode;
  isDark: boolean;
}

export const MetricCard: React.FC<MetricCardProps> = ({ title, value, icon, chart }) => {
  const { isDarkMode } = useTheme();
  const theme = getThemeStyles(isDarkMode);

  return (
    <Card
      style={{
        flex: 1,
        borderRadius: 12,
        padding: 16,
        backgroundColor: theme.card,
        borderWidth: 1,
        borderColor: theme.border,
      }}
    >
      <CardContent style={{ padding: 0, gap: 12 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <View style={{
            padding: 4,
            borderRadius: 8,
            backgroundColor: isDarkMode ? theme.surface : '#f0f0f0'
          }}>
            <View style={{
              padding: 4,
              borderRadius: 8,
              backgroundColor: isDarkMode ? theme.accent + '20' : theme.accent + '10'
            }}>
              {icon}
            </View>
          </View>
          <Text style={{ flex: 1, fontSize: 12, fontWeight: '600', color: theme.text }}>
            {title}
          </Text>
        </View>

        <Text style={{ fontSize: 18, fontWeight: '600', textAlign: 'center', color: theme.text }}>
          {value}
        </Text>

        {chart && <View style={{ alignItems: 'center' }}>{chart}</View>}
      </CardContent>
    </Card>
  );
};