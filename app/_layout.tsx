import { Stack } from "expo-router";
import { ConvexProvider } from "convex/react";
import { ThemeProvider } from "../context/ThemeContext";
import { ErrorBoundary } from "../components/ErrorBoundary";
import { convex } from "../lib/convex";
import "../global.css";

export default function RootLayout() {
  return (
    <ErrorBoundary>
      <ConvexProvider client={convex}>
        <ThemeProvider>
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: "transparent" },
            }}
          />
        </ThemeProvider>
      </ConvexProvider>
    </ErrorBoundary>
  );
}
