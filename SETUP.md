# Todo App Setup Guide

## Prerequisites

All dependencies have been installed. The app is ready to use once Convex is configured.

## Convex Setup

1. **Initialize Convex project:**
   ```bash
   npx convex dev
   ```
   This will:
   - Prompt you to log in with GitHub (or create an account)
   - Create a new Convex project
   - Generate the `_generated/api` file needed for TypeScript types
   - Provide you with a deployment URL

2. **Set the Convex URL:**
   After running `npx convex dev`, you'll get a deployment URL. Create a `.env` file in the root directory:
   ```
   EXPO_PUBLIC_CONVEX_URL=https://your-project.convex.cloud
   ```

3. **Deploy Convex functions:**
   The `npx convex dev` command will automatically watch and deploy your Convex functions. Keep it running in a separate terminal.

## Running the App

1. **Start Expo:**
   ```bash
   npx expo start
   ```

2. **Run Convex dev server (in another terminal):**
   ```bash
   npx convex dev
   ```

3. **Open the app:**
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app on your device

## Features

- ✅ Create, read, update, and delete todos
- ✅ Real-time synchronization via Convex
- ✅ Light/Dark theme switching with persistence
- ✅ Filter todos (All, Active, Completed)
- ✅ Clear completed todos
- ✅ Beautiful gradient backgrounds
- ✅ Error boundaries and loading states

## Project Structure

```
/app
  _layout.tsx - Root layout with providers
  index.tsx - Main todo screen
/components
  Header.tsx - App header with theme toggle
  TodoInput.tsx - Input for creating todos
  TodoItem.tsx - Individual todo item
  TodoList.tsx - Container for todo list
  FilterBar.tsx - Filter controls and stats
  ErrorBoundary.tsx - Error handling
/context
  ThemeContext.tsx - Theme management
/hooks
  useTodos.ts - Convex hooks for todos
/lib
  convex.ts - Convex client configuration
/convex
  schema.ts - Database schema
  functions/
    todos.ts - Convex queries and mutations
```

## Troubleshooting

- **TypeScript errors about `_generated/api`**: Run `npx convex dev` to generate the API types
- **Convex not connecting**: Make sure `EXPO_PUBLIC_CONVEX_URL` is set in `.env`
- **Theme not persisting**: Check that AsyncStorage is working (should work automatically)

