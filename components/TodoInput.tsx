import React, { useState } from "react";
import { View, TextInput, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../context/ThemeContext";

interface TodoInputProps {
  onAdd: (title: string) => void;
}

/**
 * Input component for creating new todos
 */
export const TodoInput: React.FC<TodoInputProps> = ({ onAdd }) => {
  const [text, setText] = useState("");
  const { colors } = useTheme();

  const handleSubmit = () => {
    if (text.trim()) {
      onAdd(text);
      setText("");
    }
  };

  return (
    <View
      className="flex-row items-center px-4 py-3 rounded-lg mb-6 shadow-lg"
      style={{ backgroundColor: colors.card }}
    >
      <TextInput
        className="flex-1 text-base"
        style={{ color: colors.text }}
        placeholder="Create a new todo…"
        placeholderTextColor={colors.textSecondary}
        value={text}
        onChangeText={setText}
        onSubmitEditing={handleSubmit}
        returnKeyType="done"
      />
      <TouchableOpacity onPress={handleSubmit} className="ml-2 p-2">
        <Ionicons name="add-circle-outline" size={20} color={colors.textSecondary} />
      </TouchableOpacity>
    </View>
  );
};

