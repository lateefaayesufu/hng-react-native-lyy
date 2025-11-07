import React from "react";
import { View, ScrollView } from "react-native";
import { TodoItem } from "./TodoItem";
import { useTheme } from "../context/ThemeContext";

interface Todo {
  _id: string;
  title: string;
  completed: boolean;
}

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: string, completed: boolean) => void;
  onRemove: (id: string) => void;
}

/**
 * Container component for displaying todo items
 */
export const TodoList: React.FC<TodoListProps> = ({
  todos,
  onToggle,
  onRemove,
}) => {
  const { colors } = useTheme();

  if (todos.length === 0) {
    return null;
  }

  return (
    <View
      className="rounded-lg overflow-hidden shadow-lg"
      style={{ backgroundColor: colors.card }}
    >
      <ScrollView>
        {todos.map((todo) => (
          <TodoItem
            key={todo._id}
            id={todo._id}
            title={todo.title}
            completed={todo.completed}
            onToggle={onToggle}
            onRemove={onRemove}
          />
        ))}
      </ScrollView>
    </View>
  );
};

