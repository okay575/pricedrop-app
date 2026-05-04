import { View, Text, FlatList, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useWishlistStore } from '../../store/useWishlistStore';
import { router } from 'expo-router';

export default function WishlistScreen() {
  const { wishlist, removeFromWishlist, alerts, dismissAlert } = useWishlistStore();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>❤️ My Wishlist</Text>
        <Text style={styles.headerCount}>{wishlist.length} items</Text>
      </View>

      {alerts.map(alert => (
        <View key={alert.productId} style={styles.alertBanner}>
          <Text style={styles.alertText}>
            🔥 {alert.productName} price dropped to ₱{alert.newPrice.toLocaleString()}!
          </Text>
          <TouchableOpacity onPress={() => dismissAlert(alert.productId)}>
            <Text style={styles.dismissText}>✕</Text>
          </TouchableOpacity>
        </View>
      ))}

      {wishlist.length === 0 ? (
        <View style={styles.center}>
          <Text style={styles.emptyIcon}>🛒</Text>
          <Text style={styles.emptyText}>Your wishlist is empty!</Text>
          <Text style={styles.subText}>Tap 🤍 on any product to save it here.</Text>
          <TouchableOpacity style={styles.shopBtn} onPress={() => router.push('/')}>
            <Text style={styles.shopBtnText}>Start Shopping</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={wishlist}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ padding: 12 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => router.push(`/product/${item.id}`)}
              activeOpacity={0.85}
            >
              <Image source={{ uri: item.image_url }} style={styles.image} />
              <View style={styles.info}>
                <Text style={styles.name} numberOfLines={2}>{item.name}</Text>
                <Text style={styles.category}>{item.category}</Text>
                <Text style={styles.price}>₱{item.current_price.toLocaleString()}</Text>
                <Text style={styles.watching}>👁️ Watching for price drops</Text>
              </View>
              <TouchableOpacity
                style={styles.removeBtn}
                onPress={() => removeFromWishlist(item.id)}
              >
                <Text style={styles.removeBtnText}>✕</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { backgroundColor: '#EE4D2D', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingTop: 48, paddingBottom: 14 },
  headerTitle: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  headerCount: { color: '#ffe0db', fontSize: 13 },
  alertBanner: { flexDirection: 'row', backgroundColor: '#ff6b35', padding: 12, alignItems: 'center', justifyContent: 'space-between' },
  alertText: { color: '#fff', flex: 1, fontSize: 13, fontWeight: '600' },
  dismissText: { color: '#fff', fontSize: 18, marginLeft: 8 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  emptyIcon: { fontSize: 60, marginBottom: 12 },
  emptyText: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 6 },
  subText: { color: '#888', marginBottom: 20, textAlign: 'center' },
  shopBtn: { backgroundColor: '#EE4D2D', paddingHorizontal: 28, paddingVertical: 12, borderRadius: 24 },
  shopBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 15 },
  card: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 12, marginBottom: 10, overflow: 'hidden', elevation: 2 },
  image: { width: 100, height: 100 },
  info: { flex: 1, padding: 10 },
  name: { fontSize: 14, fontWeight: '600', color: '#222' },
  category: { color: '#aaa', fontSize: 11, marginTop: 2 },
  price: { fontSize: 16, color: '#EE4D2D', fontWeight: 'bold', marginTop: 4 },
  watching: { fontSize: 11, color: '#888', marginTop: 4 },
  removeBtn: { padding: 12, justifyContent: 'center' },
  removeBtnText: { color: '#ccc', fontSize: 18 },
});