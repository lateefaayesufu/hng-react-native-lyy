import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../context/ThemeContext";

interface TodoItemProps {
  id: string;
  title: string;
  completed: boolean;
  onToggle: (id: string, completed: boolean) => void;
  onRemove: (id: string) => void;
}

/**
 * Individual todo item component
 */
export const TodoItem: React.FC<TodoItemProps> = ({
  id,
  title,
  completed,
  onToggle,
  onRemove,
}) => {
  const { colors } = useTheme();

  return (
    <View
      className="flex-row items-center px-4 py-4 border-b"
      style={{
        backgroundColor: colors.card,
        borderBottomColor: colors.border,
      }}
    >
      <TouchableOpacity
        onPress={() => onToggle(id, !completed)}
        className="mr-3"
      >
        <View
          className="w-6 h-6 rounded-full border-2 items-center justify-center"
          style={{
            borderColor: completed ? colors.gradientStart : colors.border,
            backgroundColor: completed ? colors.gradientStart : "transparent",
          }}
        >
          {completed && <Ionicons name="checkmark" size={14} color="#FFFFFF" />}
        </View>
      </TouchableOpacity>
      <Text
        className="flex-1 text-base"
        style={{
          color: completed ? colors.textSecondary : colors.text,
          textDecorationLine: completed ? "line-through" : "none",
        }}
      >
        {title}
      </Text>
      <TouchableOpacity onPress={() => onRemove(id)} className="ml-2 p-1">
        <Ionicons name="close-circle-outline" size={18} color={colors.textSecondary} />
      </TouchableOpacity>
    </View>
  );
};

