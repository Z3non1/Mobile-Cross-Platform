import React, { useRef } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, FlatList } from 'react-native';
import Swipeable from 'react-native-gesture-handler/Swipeable';
import { useApp } from '../context/AppContext';
import { formatPrice } from '../data/products';
import Navbar from '../components/Navbar';

function WishlistItem({ item, colors, onDelete, onAddToCart }) {
  const swipeRef = useRef(null);

  const renderLeftAction = () => (
    <TouchableOpacity style={styles.swipeLeft} onPress={() => { onDelete(item.id); swipeRef.current?.close(); }} activeOpacity={0.8}>
      <Text style={styles.swipeIcon}>🗑️</Text>
      <Text style={styles.swipeLabel}>Delete</Text>
    </TouchableOpacity>
  );

  const renderRightAction = () => (
    <TouchableOpacity style={styles.swipeRight} onPress={() => { onAddToCart(item); swipeRef.current?.close(); }} activeOpacity={0.8}>
      <Text style={styles.swipeIcon}>🛒</Text>
      <Text style={styles.swipeLabel}>Add to Cart</Text>
    </TouchableOpacity>
  );

  return (
    <Swipeable ref={swipeRef} renderLeftActions={renderLeftAction} renderRightActions={renderRightAction} friction={2} overshootLeft={false} overshootRight={false}>
      <View style={[styles.itemCard, { backgroundColor: colors.cardBg, borderColor: colors.border }]}>
        <Image source={{ uri: item.image }} style={styles.itemImage} resizeMode="cover" />
        <View style={styles.itemInfo}>
          <Text style={[styles.itemName, { color: colors.text }]} numberOfLines={2}>{item.name}</Text>
          {item.category && <Text style={[styles.itemCategory, { color: colors.textMuted }]}>{item.category}</Text>}
          <Text style={[styles.itemPrice, { color: colors.primary }]}>{formatPrice(item.price)}</Text>
        </View>
        <Text style={[styles.swipeHint, { color: colors.textMuted }]}>↔</Text>
      </View>
    </Swipeable>
  );
}

export default function WishlistScreen() {
  const { colors, wishlist, removeFromWishlist, wishlistToCart } = useApp();

  if (wishlist.length === 0) {
    return (
      <View style={[styles.screen, { backgroundColor: colors.background }]}>
        <Navbar title="WISHLIST" />
        <View style={styles.emptyState}>
          <Text style={styles.emptyEmoji}>💚</Text>
          <Text style={[styles.emptyTitle, { color: colors.text }]}>Your wishlist is empty</Text>
          <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>Tap ☆ on any plant to save it here</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <Navbar title="WISHLIST" />
      <View style={[styles.listHeader, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <Text style={[styles.listHeaderText, { color: colors.textSecondary }]}>{wishlist.length} plant(s) saved</Text>
        <Text style={[styles.listHint, { color: colors.textMuted }]}>Swipe ← to cart  ·  → to delete</Text>
      </View>
      <FlatList
        data={wishlist}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <WishlistItem item={item} colors={colors} onDelete={removeFromWishlist} onAddToCart={wishlistToCart} />
        )}
        ItemSeparatorComponent={() => <View style={[styles.separator, { backgroundColor: colors.divider }]} />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 32 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  listHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 12, borderBottomWidth: 1 },
  listHeaderText: { fontSize: 13, fontWeight: '600' },
  listHint: { fontSize: 11, fontStyle: 'italic' },
  itemCard: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, paddingHorizontal: 16, borderBottomWidth: 1 },
  itemImage: { width: 72, height: 72, borderRadius: 12, backgroundColor: '#C8E6C9' },
  itemInfo: { flex: 1, paddingHorizontal: 14, gap: 3 },
  itemName: { fontSize: 14, fontWeight: '700', lineHeight: 19 },
  itemCategory: { fontSize: 11, fontStyle: 'italic' },
  itemPrice: { fontSize: 15, fontWeight: '800', marginTop: 4 },
  swipeHint: { fontSize: 18, paddingLeft: 8 },
  swipeLeft: { backgroundColor: '#E63946', justifyContent: 'center', alignItems: 'center', width: 90, gap: 4 },
  swipeRight: { backgroundColor: '#2D6A4F', justifyContent: 'center', alignItems: 'center', width: 90, gap: 4 },
  swipeIcon: { fontSize: 22 },
  swipeLabel: { color: '#FFFFFF', fontSize: 11, fontWeight: '700' },
  separator: { height: 1 },
  emptyState: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 40, gap: 12 },
  emptyEmoji: { fontSize: 64 },
  emptyTitle: { fontSize: 20, fontWeight: '800', textAlign: 'center' },
  emptySubtitle: { fontSize: 14, textAlign: 'center', lineHeight: 20 },
});