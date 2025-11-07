import { useState, useCallback } from "react";

/**
 * Local state version of useTodos for when Convex is not configured
 * This allows the app to work without Convex setup
 */
export const useTodosLocal = () => {
  const [todos, setTodos] = useState<Array<{
    _id: string;
    title: string;
    completed: boolean;
    createdAt: number;
  }>>([]);

  const add = useCallback(async (title: string) => {
    if (title.trim()) {
      const newTodo = {
        _id: `local-${Date.now()}-${Math.random()}`,
        title: title.trim(),
        completed: false,
        createdAt: Date.now(),
      };
      setTodos((prev) => [newTodo, ...prev]);
    }
  }, []);

  const toggle = useCallback(async (id: string, completed: boolean) => {
    setTodos((prev) =>
      prev.map((todo) => (todo._id === id ? { ...todo, completed } : todo))
    );
  }, []);

  const remove = useCallback(async (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo._id !== id));
  }, []);

  const clear = useCallback(async () => {
    setTodos((prev) => prev.filter((todo) => !todo.completed));
  }, []);

  const activeTodos = todos.filter((todo) => !todo.completed);
  const completedTodos = todos.filter((todo) => todo.completed);

  return {
    todos,
    activeTodos,
    completedTodos,
    add,
    toggle,
    remove,
    clear,
  };
};

