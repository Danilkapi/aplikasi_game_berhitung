import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { PaperProvider, MD3LightTheme, MD3DarkTheme } from 'react-native-paper';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useEffect } from 'react';
import { initAudio } from '../src/services/audio';
import { ZooColors } from '../src/constants/colors';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  useEffect(() => {
    initAudio();
  }, []);

  const paperTheme = colorScheme === 'dark' ? {
    ...MD3DarkTheme,
    colors: { ...MD3DarkTheme.colors, primary: ZooColors.hijauMuda, secondary: ZooColors.kuningCerah },
  } : {
    ...MD3LightTheme,
    colors: { ...MD3LightTheme.colors, primary: ZooColors.hijauDaun, secondary: ZooColors.jingga },
  };

  return (
    <PaperProvider theme={paperTheme}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" options={{ animation: 'fade' }} />
        <Stack.Screen name="landing" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="auth/login" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="auth/register" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
      <StatusBar style="auto" />
    </PaperProvider>
  );
}
