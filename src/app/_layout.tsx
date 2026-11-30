import { useColorScheme } from 'react-native';
import { Stack, DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import { AnimatedSplashOverlay } from '@/components/animated-icon';

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <AnimatedSplashOverlay />
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="category/[id]"
          options={{
            headerShown: true,
            headerBackTitle: 'Home',
            headerTintColor: '#0F172A',
            headerTitleStyle: {
              fontWeight: '700',
            },
          }}
        />
      </Stack>
    </ThemeProvider>
  );
}
