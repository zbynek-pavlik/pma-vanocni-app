import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';
import {useAdventStore} from "@/src/store/adventStore";
import {useEffect} from "react";

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

    const hydrate = useAdventStore(s => s.hydrate);

    useEffect(() => { hydrate(); }, [hydrate]);


    return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="day/[day]" options={{ title: 'Detail dne' }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
