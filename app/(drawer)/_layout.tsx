import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Drawer } from 'expo-router/drawer';

export default function DrawerLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer
        screenOptions={{
          headerStyle: { backgroundColor: '#EE4D2D' },
          headerTintColor: '#fff',
          drawerActiveTintColor: '#EE4D2D',
        }}
      >
        <Drawer.Screen name="index" options={{ title: 'Menu', drawerLabel: '🏠 Home' }} />
      </Drawer>
    </GestureHandlerRootView>
  );
}