import { View, Text, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator, Image } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { useEffect, useState } from 'react';
import { supabase } from '../../services/supabase';
import { useWishlistStore, Product } from '../../store/useWishlistStore';
import { generatePathD } from '../../algorithms/svgChart';
import Svg, { Path, Line, Text as SvgText, Circle } from 'react-native-svg';

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [priceHistory, setPriceHistory] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlistStore();

  useEffect(() => {
    fetchProduct();
    fetchPriceHistory();
  }, [id]);

  const fetchProduct = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', id)
      .single();
    if (error) setError(error.message);
    else setProduct(data);
    setLoading(false);
  };

  const fetchPriceHistory = async () => {
    const { data } = await supabase
      .from('price_history')
      .select('price')
      .eq('product_id', id)
      .order('recorded_at', { ascending: true });

    if (data && data.length > 0) {
      setPriceHistory(data.map(d => d.price));
    } else {
      // Generate fake history for demo
      setPriceHistory([62000, 59000, 57000, 55000, 56000, 53000, 55000]);
    }
  };

  if (loading) return (
    <View style={styles.center}>
      <ActivityIndicator size="large" color="#EE4D2D" />
    </View>
  );

  if (error || !product) return (
    <View style={styles.center}>
      <Text style={styles.errorText}>Product not found.</Text>
      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.backLink}>← Go Back</Text>
      </TouchableOpacity>
    </View>
  );

  const inWishlist = isInWishlist(product.id);
  const chartW = 300;
  const chartH = 100;
  const pathD = generatePathD(priceHistory, chartW, chartH);
  const minPrice = Math.min(...priceHistory);
  const maxPrice = Math.max(...priceHistory);

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: product.image_url }} style={styles.image} />

      <View style={styles.body}>
        <Text style={styles.category}>{product.category}</Text>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.price}>₱{product.current_price.toLocaleString()}</Text>
        <Text style={styles.rating}>⭐ 4.8 · 120 sold · 98% positive</Text>
        <Text style={styles.desc}>{product.description}</Text>

        {/* Price History Chart */}
        <View style={styles.chartBox}>
          <Text style={styles.chartTitle}>📈 Price History</Text>
          <View style={styles.chartRange}>
            <Text style={styles.chartRangeText}>High: ₱{maxPrice.toLocaleString()}</Text>
            <Text style={styles.chartRangeText}>Low: ₱{minPrice.toLocaleString()}</Text>
          </View>
          <Svg width={chartW} height={chartH} style={styles.svg}>
            <Path
              d={pathD}
              fill="none"
              stroke="#EE4D2D"
              strokeWidth="2.5"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </Svg>
          <Text style={styles.chartSub}>Last 7 price snapshots</Text>
        </View>

        {/* Action buttons */}
        <TouchableOpacity
          style={[styles.wishBtn, inWishlist && styles.wishBtnActive]}
          onPress={() => inWishlist ? removeFromWishlist(product.id) : addToWishlist(product)}
        >
          <Text style={styles.wishBtnText}>
            {inWishlist ? '❤️ Remove from Wishlist' : '🤍 Add to Wishlist'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.buyBtn}>
          <Text style={styles.buyBtnText}>🛒 Buy Now</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  errorText: { color: '#333', fontSize: 16, marginBottom: 10 },
  backLink: { color: '#EE4D2D', fontSize: 15 },
  image: { width: '100%', height: 280, backgroundColor: '#eee' },
  body: { backgroundColor: '#fff', padding: 16, margin: 10, borderRadius: 12, elevation: 2 },
  category: { color: '#aaa', fontSize: 12, marginBottom: 4, textTransform: 'uppercase' },
  name: { fontSize: 20, fontWeight: 'bold', color: '#222', marginBottom: 8 },
  price: { fontSize: 28, color: '#EE4D2D', fontWeight: 'bold', marginBottom: 4 },
  rating: { color: '#888', fontSize: 13, marginBottom: 10 },
  desc: { color: '#555', fontSize: 14, lineHeight: 22, marginBottom: 16 },
  chartBox: { backgroundColor: '#fff8f8', borderRadius: 10, padding: 12, marginBottom: 16, borderWidth: 1, borderColor: '#ffe0db' },
  chartTitle: { fontSize: 14, fontWeight: 'bold', color: '#333', marginBottom: 6 },
  chartRange: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  chartRangeText: { fontSize: 11, color: '#888' },
  svg: { alignSelf: 'center' },
  chartSub: { textAlign: 'center', color: '#bbb', fontSize: 11, marginTop: 6 },
  wishBtn: { backgroundColor: '#fff0ee', borderWidth: 1.5, borderColor: '#EE4D2D', borderRadius: 24, padding: 14, alignItems: 'center', marginBottom: 10 },
  wishBtnActive: { backgroundColor: '#EE4D2D' },
  wishBtnText: { color: '#EE4D2D', fontWeight: 'bold', fontSize: 15 },
  buyBtn: { backgroundColor: '#EE4D2D', borderRadius: 24, padding: 14, alignItems: 'center', marginBottom: 20 },
  buyBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 15 },
});