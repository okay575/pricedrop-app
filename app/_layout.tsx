import { Stack } from 'expo-router';
import { useEffect } from 'react';
import { startPolling, stopPolling } from '../services/pollingService';

export default function RootLayout() {
  useEffect(() => {
    startPolling();
    return () => stopPolling();
  }, []);

  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="product/[id]" options={{ title: 'Product Detail', headerStyle: { backgroundColor: '#EE4D2D' }, headerTintColor: '#fff' }} />
      <Stack.Screen name="auth/login" options={{ presentation: 'modal', title: 'Login', headerStyle: { backgroundColor: '#EE4D2D' }, headerTintColor: '#fff' }} />
    </Stack>
  );
}