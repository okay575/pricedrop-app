import { View, Text, FlatList, StyleSheet, TouchableOpacity, Image, ActivityIndicator, TextInput } from 'react-native';
import { useEffect, useState } from 'react';
import { router } from 'expo-router';
import { supabase } from '../../services/supabase';
import { useWishlistStore, Product } from '../../store/useWishlistStore';

export default function HomeScreen() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlistStore();

  useEffect(() => { fetchProducts(); }, []);

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    const { data, error } = await supabase.from('products').select('*').range(0, 19);
    if (error) setError(error.message);
    else setProducts(data || []);
    setLoading(false);
  };

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return (
    <View style={styles.center}>
      <ActivityIndicator size="large" color="#EE4D2D" />
      <Text style={styles.loadingText}>Loading products...</Text>
    </View>
  );

  if (error) return (
    <View style={styles.center}>
      <Text style={styles.errorIcon}>⚠️</Text>
      <Text style={styles.errorText}>{error}</Text>
      <TouchableOpacity style={styles.retryBtn} onPress={fetchProducts}>
        <Text style={styles.retryText}>Try Again</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🛍️ PriceDrop</Text>
        <TouchableOpacity onPress={() => router.push('/auth/login')}>
          <Text style={styles.loginLink}>Login</Text>
        </TouchableOpacity>
      </View>

      {/* Search bar */}
      <View style={styles.searchRow}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search products..."
          placeholderTextColor="#999"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* Banner */}
      <View style={styles.banner}>
        <Text style={styles.bannerText}>🔥 Price drops updated daily!</Text>
      </View>

      {filtered.length === 0 ? (
        <View style={styles.center}>
          <Text style={styles.emptyText}>No products found.</Text>
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={{ padding: 8 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => router.push(`/product/${item.id}`)}
              activeOpacity={0.85}
            >
              <Image source={{ uri: item.image_url }} style={styles.image} />
              <TouchableOpacity
                style={styles.heartBtn}
                onPress={() => isInWishlist(item.id)
                  ? removeFromWishlist(item.id)
                  : addToWishlist(item)}
              >
                <Text style={styles.heartText}>
                  {isInWishlist(item.id) ? '❤️' : '🤍'}
                </Text>
              </TouchableOpacity>
              <View style={styles.cardBody}>
                <Text style={styles.cardName} numberOfLines={2}>{item.name}</Text>
                <Text style={styles.cardCategory}>{item.category}</Text>
                <Text style={styles.cardPrice}>₱{item.current_price.toLocaleString()}</Text>
                <View style={styles.soldRow}>
                  <Text style={styles.soldText}>⭐ 4.8 | 120 sold</Text>
                </View>
              </View>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  loadingText: { marginTop: 10, color: '#EE4D2D', fontWeight: '600' },
  errorIcon: { fontSize: 40, marginBottom: 8 },
  errorText: { color: '#333', marginBottom: 12, textAlign: 'center' },
  retryBtn: { backgroundColor: '#EE4D2D', paddingHorizontal: 24, paddingVertical: 10, borderRadius: 20 },
  retryText: { color: '#fff', fontWeight: 'bold' },
  emptyText: { color: '#999', fontSize: 16 },

  header: { backgroundColor: '#EE4D2D', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingTop: 48, paddingBottom: 12 },
  headerTitle: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  loginLink: { color: '#fff', fontSize: 14, textDecorationLine: 'underline' },

  searchRow: { backgroundColor: '#EE4D2D', paddingHorizontal: 12, paddingBottom: 12 },
  searchInput: { backgroundColor: '#fff', borderRadius: 20, paddingHorizontal: 16, paddingVertical: 8, fontSize: 14, color: '#333' },

  banner: { backgroundColor: '#fff3e0', padding: 10, alignItems: 'center', borderBottomWidth: 1, borderColor: '#ffe0b2' },
  bannerText: { color: '#e65100', fontWeight: '600', fontSize: 13 },

  row: { justifyContent: 'space-between', paddingHorizontal: 4 },
  card: { backgroundColor: '#fff', borderRadius: 10, marginBottom: 10, width: '48%', overflow: 'hidden', elevation: 2, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 4 },
  image: { width: '100%', height: 140 },
  heartBtn: { position: 'absolute', top: 8, right: 8, backgroundColor: 'rgba(255,255,255,0.85)', borderRadius: 20, padding: 4 },
  heartText: { fontSize: 16 },
  cardBody: { padding: 8 },
  cardName: { fontSize: 13, fontWeight: '600', color: '#222', marginBottom: 2 },
  cardCategory: { fontSize: 11, color: '#aaa', marginBottom: 4 },
  cardPrice: { fontSize: 16, color: '#EE4D2D', fontWeight: 'bold' },
  soldRow: { marginTop: 4 },
  soldText: { fontSize: 11, color: '#888' },
});