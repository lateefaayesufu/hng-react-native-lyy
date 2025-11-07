import React, { useState } from "react";
import { ActivityIndicator, ImageBackground, ScrollView, StyleSheet, View } from "react-native";
import { FilterBar } from "../components/FilterBar";
import { Header } from "../components/Header";
import { TodoInput } from "../components/TodoInput";
import { TodoList } from "../components/TodoList";
import { useTheme } from "../context/ThemeContext";
import { useTodos } from "../hooks/useTodos";

type Filter = "all" | "active" | "completed";

/**
 * Main HomeScreen component with todo list functionality
 */
export default function Index() {
  const [filter, setFilter] = useState<Filter>("all");
  const { todos, activeTodos, add, toggle, remove, clear } = useTodos();
  const { colors, theme } = useTheme();

  const filteredTodos =
    filter === "active"
      ? activeTodos
      : filter === "completed"
      ? todos.filter((todo: any) => todo.completed)
      : todos;

  const handleAdd = async (title: string) => {
    await add(title);
  };

  const handleToggle = async (id: string, completed: boolean) => {
    await toggle(id, completed);
  };

  const handleRemove = async (id: string) => {
    await remove(id);
  };

  const handleClearCompleted = async () => {
    await clear();
  };

  const backgroundImage = theme === "dark"
    ? require("../assets/images/bg/bg-desktop-dark.jpg")
    : require("../assets/images/bg/bg-desktop-light.jpg");

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Background image for top 30-35% of screen */}
      <ImageBackground
        source={backgroundImage}
        style={styles.headerBackground}
        resizeMode="cover"
      >
        <View style={styles.headerContent}>
          <Header />
        </View>
      </ImageBackground>

      {/* Main content area with solid background */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          <TodoInput onAdd={handleAdd} />
          {todos === undefined ? (
            <View className="items-center justify-center py-20">
              <ActivityIndicator size="large" color={colors.text} />
            </View>
          ) : (
            <>
              <TodoList
                todos={filteredTodos}
                onToggle={handleToggle}
                onRemove={handleRemove}
              />
              {todos.length > 0 && (
                <FilterBar
                  activeCount={activeTodos.length}
                  currentFilter={filter}
                  onFilterChange={setFilter}
                  onClearCompleted={handleClearCompleted}
                />
              )}
            </>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerBackground: {
    height: 300, // Fixed height for mobile (300px as requested)
    width: "100%",
  },
  headerContent: {
    flex: 1,
    justifyContent: "flex-start",
    paddingTop: 48,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
  },
});
