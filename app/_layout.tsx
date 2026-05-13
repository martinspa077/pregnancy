import { useFonts } from 'expo-font';
import { Stack, useRouter, useSegments } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { I18nProvider } from '@/i18n/I18nProvider';
import { ProfileProvider, useProfile } from '@/lib/ProfileProvider';
import { SessionProvider, useSession } from '@/lib/SessionProvider';
import { FONT_ASSETS } from '@/theme/tokens';
import { ThemeProvider, useTheme } from '@/theme/ThemeProvider';

SplashScreen.preventAutoHideAsync().catch(() => {});

export default function RootLayout() {
  const [fontsLoaded, fontsError] = useFonts(FONT_ASSETS);

  useEffect(() => {
    if (fontsLoaded || fontsError) {
      SplashScreen.hideAsync().catch(() => {});
    }
  }, [fontsLoaded, fontsError]);

  if (!fontsLoaded && !fontsError) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ThemeProvider>
          <I18nProvider>
            <SessionProvider>
              <ProfileProvider>
                <ThemedShell />
              </ProfileProvider>
            </SessionProvider>
          </I18nProvider>
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

function ThemedShell() {
  const { dark, colors } = useTheme();

  return (
    <View style={{ flex: 1, backgroundColor: colors.bgPage }}>
      <StatusBar style={dark ? 'light' : 'dark'} />
      <AuthGate />
    </View>
  );
}

function AuthGate() {
  const { session, loading: sessionLoading } = useSession();
  const { profile, loading: profileLoading } = useProfile();
  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    if (sessionLoading) return;
    if (session && profileLoading && !profile) return;

    const first = segments[0];
    const inAuth = first === '(auth)';
    const inOnboarding = first === '(onboarding)';

    if (!session) {
      if (!inAuth) router.replace('/(auth)/sign-in');
      return;
    }

    if (profile && !profile.onboarding_completed) {
      if (!inOnboarding) router.replace('/(onboarding)');
      return;
    }

    if (profile?.onboarding_completed && (inAuth || inOnboarding)) {
      router.replace('/(tabs)');
    }
  }, [session, profile, sessionLoading, profileLoading, segments, router]);

  return (
    <Stack screenOptions={{ headerShown: false, animation: 'fade' }}>
      <Stack.Screen name="(auth)" />
      <Stack.Screen name="(onboarding)" />
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="week-detail" options={{ animation: 'slide_from_right' }} />
      <Stack.Screen name="symptoms" options={{ animation: 'slide_from_right' }} />
      <Stack.Screen name="companion" options={{ animation: 'slide_from_right' }} />
      <Stack.Screen name="meditation-player" options={{ animation: 'slide_from_bottom' }} />
      <Stack.Screen name="journal-entry" options={{ animation: 'slide_from_bottom' }} />
      <Stack.Screen name="checklist" options={{ animation: 'slide_from_right' }} />
      <Stack.Screen name="achievements" options={{ animation: 'slide_from_right' }} />
      <Stack.Screen name="settings" options={{ animation: 'slide_from_right' }} />
      <Stack.Screen name="cycle" options={{ animation: 'slide_from_right' }} />
      <Stack.Screen name="notifications" options={{ animation: 'slide_from_right' }} />
    </Stack>
  );
}
