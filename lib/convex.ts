import { ConvexReactClient } from "convex/react";

/**
 * Convex client configuration
 * The deployment URL will be set via environment variable EXPO_PUBLIC_CONVEX_URL
 */
const convexUrl = process.env.EXPO_PUBLIC_CONVEX_URL?.trim();

export const isConvexConfigured = !!convexUrl && convexUrl !== "";

if (!isConvexConfigured) {
  console.warn(
    "Warning: EXPO_PUBLIC_CONVEX_URL is not set. Convex will not work until this is configured."
  );
  console.warn("Run `npx convex dev` to set up Convex and get your deployment URL.");
}

// Create client only if URL is valid
// Use a valid-looking placeholder that won't cause URL parsing errors
let convex: ConvexReactClient;
try {
  convex = new ConvexReactClient(
    convexUrl || "https://placeholder-12345.convex.cloud"
  );
} catch (error) {
  // Fallback if URL is invalid - create with a minimal valid URL
  console.warn("Failed to create Convex client, using fallback");
  convex = new ConvexReactClient("https://fallback.convex.cloud");
}

export { convex };

