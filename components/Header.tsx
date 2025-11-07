import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { useTheme } from "../context/ThemeContext";

/**
 * Header component with title and theme toggle
 */
export const Header: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  // Header text should be white/light for visibility on background images
  const headerTextColor = "#FFFFFF";

  return (
    <View className="flex-row items-center justify-between px-6 pt-16 pb-8">
      <Text
        className="text-3xl font-bold tracking-widest"
        style={{ color: headerTextColor }}
      >
        TODO
      </Text>
      <TouchableOpacity onPress={toggleTheme} className="p-2">
        {theme === "light" ? (
          <Ionicons name="moon-outline" size={24} color={headerTextColor} />
        ) : (
          <Ionicons name="sunny-outline" size={24} color={headerTextColor} />
        )}
      </TouchableOpacity>
    </View>
  );
};

