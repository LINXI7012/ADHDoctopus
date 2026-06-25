import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      {/*
        Root stack. The 3-tab bar lives inside `(tabs)`; every screen below it
        is reached via router.push(...) and stacks on top of the tabs.
        See constants/routes.ts for the canonical route list and flow order.
      */}
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />

        {/* --- "Find a Shell" core flow --- */}
        <Stack.Screen
          name="task-input"
          options={{ headerShown: false, presentation: 'transparentModal', animation: 'slide_from_bottom' }}
        />
        <Stack.Screen name="ai-task-breakdown" options={{ headerShown: false }} />
        <Stack.Screen name="shell-preview" options={{ headerShown: false }} />
        <Stack.Screen name="start-ritual" options={{ headerShown: false, gestureEnabled: false }} />
        <Stack.Screen name="focus" options={{ headerShown: false, gestureEnabled: false }} />
        <Stack.Screen name="focus-lock" options={{ headerShown: false, animation: 'fade' }} />
        <Stack.Screen
          name="pause"
          options={{ presentation: 'transparentModal', headerShown: false, animation: 'fade' }}
        />
        <Stack.Screen
          name="pause-reason"
          options={{ presentation: 'transparentModal', headerShown: false, animation: 'fade' }}
        />
        <Stack.Screen
          name="shell-lost"
          options={{ presentation: 'transparentModal', headerShown: false, animation: 'fade' }}
        />
        <Stack.Screen name="finish" options={{ headerShown: false, gestureEnabled: false }} />

        {/* --- Scheduling --- */}
        <Stack.Screen
          name="schedule"
          options={{ presentation: 'transparentModal', headerShown: false, animation: 'fade' }}
        />
        <Stack.Screen name="schedule-steps" options={{ headerShown: false }} />
        <Stack.Screen name="schedule-confirm" options={{ headerShown: false }} />

        {/* --- Inventory --- */}
        <Stack.Screen name="inventory-dressup" options={{ headerShown: false }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
