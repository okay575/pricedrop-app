import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';

export default function DrawerHome() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🛍️ PriceDrop</Text>
      <Text style={styles.subtitle}>Navigate the app</Text>

      <TouchableOpacity style={styles.btn} onPress={() => router.push('/(tabs)')}>
        <Text style={styles.btnText}>🏠 Browse Products</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.btn} onPress={() => router.push('/(tabs)/wishlist')}>
        <Text style={styles.btnText}>❤️ My Wishlist</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.btn} onPress={() => router.push('/auth/login')}>
        <Text style={styles.btnText}>👤 Login / Sign Up</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: 'center' },
  title: { fontSize: 28, fontWeight: 'bold', color: '#EE4D2D', textAlign: 'center', marginBottom: 8 },
  subtitle: { color: '#888', textAlign: 'center', marginBottom: 32 },
  btn: { borderWidth: 1, borderColor: '#EE4D2D', borderRadius: 12, padding: 16, alignItems: 'center', marginBottom: 12 },
  btnText: { color: '#EE4D2D', fontWeight: 'bold', fontSize: 15 },
});