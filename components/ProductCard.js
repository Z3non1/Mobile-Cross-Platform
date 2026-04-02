import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useApp } from '../context/AppContext';
import { formatPrice } from '../data/products';

export default function ProductCard({ product }) {
  const { colors, addToCart, toggleWishlist, isInWishlist } = useApp();
  const router = useRouter();
  const wishlisted = isInWishlist(product.id);

  const handleOpenDetail = () => {
    router.push({
      pathname: '/product-detail',
      params: { product: JSON.stringify(product) },
    });
  };

  return (
    <View style={[styles.card, { backgroundColor: colors.cardBg, shadowColor: colors.shadowColor, borderColor: colors.border }]}>

      {/* Klik gambar/nama → buka detail */}
      <TouchableOpacity onPress={handleOpenDetail} activeOpacity={0.9}>
        <View style={styles.imageContainer}>
          <Image source={{ uri: product.image }} style={styles.image} resizeMode="cover" />
          {product.category && (
            <View style={[styles.categoryBadge, { backgroundColor: colors.primary }]}>
              <Text style={styles.categoryText}>{product.category}</Text>
            </View>
          )}
          {/* Tap to view hint */}
          <View style={styles.viewHint}>
            <Text style={styles.viewHintText}>tap to view</Text>
          </View>
        </View>
      </TouchableOpacity>

      <TouchableOpacity onPress={handleOpenDetail} activeOpacity={0.8} style={styles.info}>
        <Text style={[styles.name, { color: colors.text }]} numberOfLines={2}>
          {product.name}
        </Text>
        {product.rating && (
          <View style={styles.ratingRow}>
            <Text style={styles.ratingIcon}>⭐</Text>
            <Text style={[styles.ratingText, { color: colors.textSecondary }]}>{product.rating}</Text>
          </View>
        )}
        <Text style={[styles.price, { color: colors.primary }]}>{formatPrice(product.price)}</Text>
      </TouchableOpacity>

      {/* Action Buttons */}
      <View style={[styles.actions, { borderTopColor: colors.border }]}>
        <TouchableOpacity
          onPress={() => toggleWishlist(product)}
          style={[styles.actionBtn, styles.wishlistBtn, wishlisted && { backgroundColor: colors.star + '22' }]}
          activeOpacity={0.7}
        >
          <Text style={[styles.actionIcon, { color: wishlisted ? colors.star : colors.textMuted }]}>
            {wishlisted ? '★' : '☆'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => addToCart(product)}
          style={[styles.actionBtn, { backgroundColor: colors.primary }]}
          activeOpacity={0.7}
        >
          <Text style={styles.cartIcon}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16, overflow: 'hidden', borderWidth: 1,
    shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.1, shadowRadius: 8,
    elevation: 4, flex: 1, margin: 6,
  },
  imageContainer: { position: 'relative' },
  image: { width: '100%', height: 130, backgroundColor: '#E8F5E9' },
  categoryBadge: {
    position: 'absolute', top: 8, left: 8,
    paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20,
  },
  categoryText: { color: '#FFFFFF', fontSize: 9, fontWeight: '700', letterSpacing: 0.5 },
  viewHint: {
    position: 'absolute', bottom: 6, right: 8,
    backgroundColor: 'rgba(0,0,0,0.4)',
    paddingHorizontal: 7, paddingVertical: 3, borderRadius: 10,
  },
  viewHintText: { color: '#FFFFFF', fontSize: 9, fontWeight: '600' },
  info: { padding: 10, gap: 4 },
  name: { fontSize: 12, fontWeight: '700', lineHeight: 16 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  ratingIcon: { fontSize: 10 },
  ratingText: { fontSize: 10, fontWeight: '600' },
  price: { fontSize: 13, fontWeight: '800' },
  actions: { flexDirection: 'row', borderTopWidth: 1 },
  actionBtn: { flex: 1, paddingVertical: 10, justifyContent: 'center', alignItems: 'center' },
  wishlistBtn: { borderRightWidth: 1, borderRightColor: 'rgba(0,0,0,0.06)' },
  actionIcon: { fontSize: 18, fontWeight: '700' },
  cartIcon: { fontSize: 20, fontWeight: '800', color: '#FFFFFF' },
});