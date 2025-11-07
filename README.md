React Native Todo App
A beautiful, real-time todo list application built with React Native (Expo), Convex, and NativeWind.

Features
✅ Create, Read, Update, Delete todos
🌓 Light and Dark theme switching with persistence
🔄 Real-time synchronization across devices using Convex
🔍 Filter todos (All, Active, Completed)
🎨 Beautiful gradient UI matching the design spec
📱 Responsive design for iOS and Android
Tech Stack
Frontend: React Native (Expo)
Backend: Convex (real-time database)
Styling: NativeWind (Tailwind CSS for React Native)
Icons: Lucide React Native
State Persistence: AsyncStorage
Prerequisites
Node.js (v20.19.4 or higher recommended)
npm or yarn
Expo CLI
Convex account (free tier available)
Setup Instructions
1. Install Dependencies
npm install
2. Set Up Convex Backend
Install Convex CLI globally (if not already installed):

npm install -g convex
Login to Convex:

npx convex login
Initialize Convex in your project:

npx convex dev
This will:

Create a new Convex project (or link to an existing one)
Generate the convex/_generated folder with API types
Start the Convex development server
Provide you with a deployment URL
Copy the Convex URL provided and add it to your .env file:

# Create .env file in the root directory
EXPO_PUBLIC_CONVEX_URL=your_convex_url_here
3. Start the Development Server
In a new terminal, start the Expo development server:

npx expo start
Then press:

i for iOS simulator
a for Android emulator
w for web browser
Scan QR code with Expo Go app on your device
Project Structure
├── app/                    # Expo Router app directory
│   ├── _layout.tsx        # Root layout with providers
│   └── index.tsx          # Home screen
├── src/
│   ├── components/        # React components
│   │   ├── Header.tsx
│   │   ├── TodoInput.tsx
│   │   ├── TodoItem.tsx
│   │   ├── TodoList.tsx
│   │   └── FilterBar.tsx
│   ├── context/           # React Context
│   │   └── ThemeContext.tsx
│   ├── hooks/             # Custom hooks
│   │   └── useTodos.ts
│   ├── lib/               # Utilities
│   │   └── convex.ts
│   ├── screens/           # Screen components
│   │   └── HomeScreen.tsx
│   └── styles/            # Theme styles
│       └── themes.ts
├── convex/                # Convex backend
│   ├── schema.ts          # Database schema
│   └── functions/         # Backend functions
│       └── todos.ts
└── ...
Usage
Adding Todos
Type in the input field at the top
Press Enter or tap the plus icon to add a todo
Managing Todos
Tap the checkbox to mark a todo as completed/active
Tap the X icon to delete a todo
Use filter buttons to view All, Active, or Completed todos
Tap "Clear Completed" to remove all completed todos
Theme Switching
Tap the moon/sun icon in the header to toggle between light and dark themes
Theme preference is automatically saved and restored on app restart
Development
Running Convex Dev Server
Keep the Convex dev server running in a separate terminal:

npx convex dev
This enables:

Real-time updates
Automatic schema validation
Type-safe API generation
Building for Production
Deploy Convex backend:

npx convex deploy
Build Expo app:

npx expo build:android
# or
npx expo build:ios
Troubleshooting
Convex URL Not Set
If you see a warning about EXPO_PUBLIC_CONVEX_URL, make sure:

You've run npx convex dev and copied the URL
Created a .env file with EXPO_PUBLIC_CONVEX_URL=your_url
Restarted the Expo development server
NativeWind Styles Not Working
Make sure:

The global.css file is imported in app/_layout.tsx
babel.config.js includes NativeWind preset
Metro bundler cache is cleared: npx expo start -c
Learn More
Convex Documentation
NativeWind Documentation
Expo Documentation
React Native Documentation
