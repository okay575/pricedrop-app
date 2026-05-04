import { Stack } from 'expo-router';
import { useEffect } from 'react';
import { startPolling, stopPolling } from '../services/pollingService';
import { setupDatabase } from '../database/localDb';
import { useWishlistStore } from '../store/useWishlistStore';

export default function RootLayout() {
  const loadWishlist = useWishlistStore(state => state.loadWishlist);

  useEffect(() => {
    setupDatabase();
    loadWishlist();
    startPolling();
    return () => stopPolling();
  }, []);

  return (
    <Stack>
      <Stack.Screen name="(drawer)" options={{ headerShown: false }} />
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="product/[id]" options={{ title: 'Product Detail', headerStyle: { backgroundColor: '#EE4D2D' }, headerTintColor: '#fff' }} />
      <Stack.Screen name="auth/login" options={{ presentation: 'modal', title: 'Login', headerStyle: { backgroundColor: '#EE4D2D' }, headerTintColor: '#fff' }} />
    </Stack>
  );
}