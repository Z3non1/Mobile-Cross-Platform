import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useApp } from '../context/AppContext';
import { formatPrice } from '../data/products';
import Navbar from '../components/Navbar';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function ProductDetailScreen() {
  const { colors, addToCart, toggleWishlist, isInWishlist } = useApp();
  const router = useRouter();
  const params = useLocalSearchParams();

  const product = params.product ? JSON.parse(params.product) : null;
  const [qty, setQty] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  if (!product) {
    return (
      <View style={[styles.screen, { backgroundColor: colors.background }]}>
        <Navbar title="DETAIL" />
        <View style={styles.emptyState}>
          <Text style={styles.emptyEmoji}>🌿</Text>
          <Text style={[styles.emptyTitle, { color: colors.text }]}>Product not found</Text>
          <TouchableOpacity
            onPress={() => router.back()}
            style={[styles.btn, { backgroundColor: colors.primary }]}
          >
            <Text style={styles.btnText}>← Go Back</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  const wishlisted = isInWishlist(product.id);

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) {
      addToCart(product);
    }
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const CARE_TIPS = [
    { icon: '☀️', label: 'Light',    value: product.category === 'Succulents' || product.category === 'Cacti' ? 'Full Sun' : 'Indirect Light' },
    { icon: '💧', label: 'Water',    value: product.category === 'Succulents' ? 'Low'    : 'Moderate' },
    { icon: '🌡️', label: 'Temp',     value: '18°C – 28°C' },
    { icon: '💨', label: 'Humidity', value: product.category === 'Aroids'    ? 'High'   : 'Medium'   },
  ];

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <Navbar title="DETAIL" />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.container}>

        {/* Back Button */}
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn} activeOpacity={0.7}>
          <Text style={[styles.backBtnText, { color: colors.primary }]}>← Back</Text>
        </TouchableOpacity>

        {/* Product Image */}
        <View style={[styles.imageCard, { backgroundColor: colors.cardBg, borderColor: colors.border }]}>
          <Image
            source={{ uri: product.image }}
            style={styles.productImage}
            resizeMode="cover"
          />

          {/* Category Badge */}
          {product.category && (
            <View style={[styles.categoryBadge, { backgroundColor: colors.primary }]}>
              <Text style={styles.categoryText}>{product.category}</Text>
            </View>
          )}

          {/* Wishlist Button */}
          <TouchableOpacity
            onPress={() => toggleWishlist(product)}
            style={[
              styles.wishlistBtn,
              { backgroundColor: wishlisted ? colors.star + '33' : 'rgba(255,255,255,0.9)' },
            ]}
            activeOpacity={0.8}
          >
            <Text style={[styles.wishlistIcon, { color: wishlisted ? colors.star : colors.textMuted }]}>
              {wishlisted ? '★' : '☆'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Product Info */}
        <View style={[styles.infoCard, { backgroundColor: colors.cardBg, borderColor: colors.border }]}>
          <Text style={[styles.productName, { color: colors.text }]}>{product.name}</Text>

          {/* Rating */}
          {product.rating && (
            <View style={styles.ratingRow}>
              {[1, 2, 3, 4, 5].map((star) => (
                <Text
                  key={star}
                  style={[
                    styles.starIcon,
                    { color: star <= Math.round(product.rating) ? colors.star : colors.border },
                  ]}
                >
                  ★
                </Text>
              ))}
              <Text style={[styles.ratingValue, { color: colors.textSecondary }]}>
                {product.rating} / 5.0
              </Text>
            </View>
          )}

          {/* Price */}
          <View style={styles.priceRow}>
            <Text style={[styles.price, { color: colors.primary }]}>
              {formatPrice(product.price)}
            </Text>
            {product.originalPrice && (
              <Text style={[styles.originalPrice, { color: colors.textMuted }]}>
                {formatPrice(product.originalPrice)}
              </Text>
            )}
            {product.originalPrice && (
              <View style={[styles.discountBadge, { backgroundColor: '#E63946' }]}>
                <Text style={styles.discountText}>
                  {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
                </Text>
              </View>
            )}
          </View>

          {/* Description */}
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <Text style={[styles.descTitle, { color: colors.text }]}>About this plant</Text>
          <Text style={[styles.description, { color: colors.textSecondary }]}>
            {product.description ||
              `${product.name} is a rare and exotic plant highly sought after by collectors and plant enthusiasts. Known for its unique appearance and stunning visual characteristics, this plant makes a perfect statement piece for any space. Each plant is carefully selected and packaged to ensure it arrives in perfect condition.`}
          </Text>
        </View>

        {/* Care Guide */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>🌿 Care Guide</Text>
        <View style={styles.careGrid}>
          {CARE_TIPS.map((tip, i) => (
            <View
              key={i}
              style={[styles.careCard, { backgroundColor: colors.cardBg, borderColor: colors.border }]}
            >
              <Text style={styles.careIcon}>{tip.icon}</Text>
              <Text style={[styles.careLabel, { color: colors.textMuted }]}>{tip.label}</Text>
              <Text style={[styles.careValue, { color: colors.text }]}>{tip.value}</Text>
            </View>
          ))}
        </View>

        {/* What's Included */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>📦 What's Included</Text>
        <View style={[styles.includedCard, { backgroundColor: colors.cardBg, borderColor: colors.border }]}>
          {[
            '🌱 1x Live Plant (as shown)',
            '🪴 Premium potting mix',
            '📋 Care instruction card',
            '✈️ Secure eco-packaging',
          ].map((item, i) => (
            <View key={i} style={styles.includedRow}>
              <Text style={[styles.includedText, { color: colors.textSecondary }]}>{item}</Text>
            </View>
          ))}
        </View>

        {/* Quantity & Add to Cart */}
        <View style={[styles.actionCard, { backgroundColor: colors.cardBg, borderColor: colors.border }]}>
          <Text style={[styles.actionTitle, { color: colors.text }]}>Quantity</Text>

          <View style={styles.qtyRow}>
            <TouchableOpacity
              onPress={() => setQty((q) => Math.max(1, q - 1))}
              style={[styles.qtyBtn, { backgroundColor: colors.border }]}
              activeOpacity={0.7}
            >
              <Text style={[styles.qtyBtnText, { color: colors.text }]}>−</Text>
            </TouchableOpacity>
            <Text style={[styles.qtyValue, { color: colors.text }]}>{qty}</Text>
            <TouchableOpacity
              onPress={() => setQty((q) => q + 1)}
              style={[styles.qtyBtn, { backgroundColor: colors.primary }]}
              activeOpacity={0.7}
            >
              <Text style={[styles.qtyBtnText, { color: '#FFFFFF' }]}>+</Text>
            </TouchableOpacity>

            <View style={styles.subtotalBox}>
              <Text style={[styles.subtotalLabel, { color: colors.textMuted }]}>Subtotal</Text>
              <Text style={[styles.subtotalValue, { color: colors.primary }]}>
                {formatPrice(product.price * qty)}
              </Text>
            </View>
          </View>

          {/* Buttons */}
          <View style={styles.btnRow}>
            <TouchableOpacity
              onPress={() => toggleWishlist(product)}
              style={[
                styles.wishBtn,
                {
                  borderColor: wishlisted ? colors.star : colors.border,
                  backgroundColor: wishlisted ? colors.star + '15' : 'transparent',
                },
              ]}
              activeOpacity={0.8}
            >
              <Text style={[styles.wishBtnText, { color: wishlisted ? colors.star : colors.textSecondary }]}>
                {wishlisted ? '★ Wishlisted' : '☆ Wishlist'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleAddToCart}
              style={[
                styles.cartBtn,
                { backgroundColor: addedToCart ? colors.success : colors.primary },
              ]}
              activeOpacity={0.8}
            >
              <Text style={styles.cartBtnText}>
                {addedToCart ? '✓ Added!' : '🛒 Add to Cart'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  container: { padding: 16, paddingBottom: 40, gap: 14 },

  backBtn: { paddingVertical: 4 },
  backBtnText: { fontSize: 14, fontWeight: '700' },

  // Image Card
  imageCard: {
    borderRadius: 20, borderWidth: 1,
    overflow: 'hidden', position: 'relative',
  },
  productImage: {
    width: '100%',
    height: SCREEN_WIDTH - 32,
    backgroundColor: '#C8E6C9',
  },
  categoryBadge: {
    position: 'absolute', top: 14, left: 14,
    paddingHorizontal: 12, paddingVertical: 5,
    borderRadius: 20,
  },
  categoryText: { color: '#FFFFFF', fontSize: 11, fontWeight: '700', letterSpacing: 0.5 },
  wishlistBtn: {
    position: 'absolute', top: 14, right: 14,
    width: 44, height: 44, borderRadius: 22,
    justifyContent: 'center', alignItems: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15, shadowRadius: 4, elevation: 4,
  },
  wishlistIcon: { fontSize: 24, fontWeight: '700' },

  infoCard: { borderRadius: 20, borderWidth: 1, padding: 18, gap: 10 },
  productName: { fontSize: 22, fontWeight: '900', lineHeight: 28 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  starIcon: { fontSize: 16 },
  ratingValue: { fontSize: 13, marginLeft: 6, fontWeight: '600' },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: 10, flexWrap: 'wrap' },
  price: { fontSize: 26, fontWeight: '900' },
  originalPrice: { fontSize: 15, textDecorationLine: 'line-through' },
  discountBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20 },
  discountText: { color: '#FFFFFF', fontSize: 11, fontWeight: '800' },
  divider: { height: 1, marginVertical: 4 },
  descTitle: { fontSize: 14, fontWeight: '800' },
  description: { fontSize: 13, lineHeight: 21 },

  sectionTitle: { fontSize: 15, fontWeight: '800', marginTop: 4 },

  careGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  careCard: {
    flex: 1, minWidth: '44%',
    borderRadius: 14, borderWidth: 1,
    padding: 14, alignItems: 'center', gap: 5,
  },
  careIcon: { fontSize: 24 },
  careLabel: { fontSize: 11 },
  careValue: { fontSize: 13, fontWeight: '700', textAlign: 'center' },

  includedCard: { borderRadius: 16, borderWidth: 1, padding: 16, gap: 10 },
  includedRow: { flexDirection: 'row', alignItems: 'center' },
  includedText: { fontSize: 13, lineHeight: 20 },

  actionCard: { borderRadius: 20, borderWidth: 1, padding: 18, gap: 14 },
  actionTitle: { fontSize: 14, fontWeight: '800' },
  qtyRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  qtyBtn: { width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
  qtyBtnText: { fontSize: 20, fontWeight: '700', lineHeight: 24 },
  qtyValue: { fontSize: 20, fontWeight: '900', minWidth: 32, textAlign: 'center' },
  subtotalBox: { flex: 1, alignItems: 'flex-end' },
  subtotalLabel: { fontSize: 11 },
  subtotalValue: { fontSize: 18, fontWeight: '900' },
  btnRow: { flexDirection: 'row', gap: 10 },
  wishBtn: {
    flex: 1, paddingVertical: 13, borderRadius: 14,
    borderWidth: 1.5, alignItems: 'center',
  },
  wishBtnText: { fontSize: 13, fontWeight: '700' },
  cartBtn: { flex: 2, paddingVertical: 13, borderRadius: 14, alignItems: 'center' },
  cartBtnText: { color: '#FFFFFF', fontSize: 14, fontWeight: '800' },

  emptyState: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 },
  emptyEmoji: { fontSize: 48 },
  emptyTitle: { fontSize: 18, fontWeight: '700' },
  btn: { paddingHorizontal: 28, paddingVertical: 12, borderRadius: 30, marginTop: 8 },
  btnText: { color: '#FFFFFF', fontSize: 15, fontWeight: '800' },
});