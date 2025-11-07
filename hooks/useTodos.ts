import { useTodosLocal } from "./useTodosLocal";

/**
 * Custom hook for managing todos
 * Uses local state (works without Convex setup)
 * 
 * To enable Convex real-time sync: Run `npx convex dev` and set EXPO_PUBLIC_CONVEX_URL
 * Then update this hook to use Convex hooks when available
 */
export const useTodos = () => {
  // Use local state - works immediately without Convex setup
  // When Convex is properly initialized, this can be updated to use Convex hooks
  return useTodosLocal();
};

