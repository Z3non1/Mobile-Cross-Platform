import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, FlatList, StyleSheet, Alert, Modal } from 'react-native';
import { useApp } from '../context/AppContext';
import { formatPrice } from '../data/products';
import Navbar from '../components/Navbar';
import { useRouter } from 'expo-router';

function CartItem({ item, colors, onUpdate }) {
  return (
    <View style={[styles.item, { backgroundColor: colors.cardBg, borderColor: colors.border }]}>
      <Image source={{ uri: item.image }} style={styles.itemImage} resizeMode="cover" />
      <View style={styles.itemDetails}>
        <Text style={[styles.itemName, { color: colors.text }]} numberOfLines={2}>{item.name}</Text>
        <Text style={[styles.itemUnitPrice, { color: colors.textSecondary }]}>{formatPrice(item.price)} / item</Text>
        <Text style={[styles.itemSubtotal, { color: colors.primary }]}>Subtotal: {formatPrice(item.price * item.quantity)}</Text>
      </View>
      <View style={styles.qtyControl}>
        <TouchableOpacity
          onPress={() => onUpdate(item.id, -1)}
          style={[styles.qtyBtn, { backgroundColor: colors.border }]}
          activeOpacity={0.7}
        >
          <Text style={[styles.qtyBtnText, { color: colors.text }]}>−</Text>
        </TouchableOpacity>
        <Text style={[styles.qtyValue, { color: colors.text }]}>{item.quantity}</Text>
        <TouchableOpacity
          onPress={() => onUpdate(item.id, +1)}
          style={[styles.qtyBtn, { backgroundColor: colors.primary }]}
          activeOpacity={0.7}
        >
          <Text style={[styles.qtyBtnText, { color: '#FFFFFF' }]}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function CartScreen() {
  const { colors, cart, cartTotal, cartCount, updateQuantity, checkout } = useApp();
  const router = useRouter();
  const [successModal, setSuccessModal] = useState(false);
  const [lastTxId, setLastTxId] = useState('');

  const handleCheckout = () => {
    if (cart.length === 0) return;
    Alert.alert(
      '🌿 Confirm Order',
      `Order ${cartCount} item(s) for ${formatPrice(cartTotal)}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Checkout',
          onPress: () => {
            const txId = checkout();
            setLastTxId(txId);
            setSuccessModal(true);
          },
        },
      ]
    );
  };

  if (cart.length === 0) {
    return (
      <View style={[styles.screen, { backgroundColor: colors.background }]}>
        <Navbar title="CART" />
        <View style={styles.emptyState}>
          <Text style={styles.emptyEmoji}>🛒</Text>
          <Text style={[styles.emptyTitle, { color: colors.text }]}>Your cart is empty</Text>
          <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
            Add some plants and start growing!
          </Text>
          <TouchableOpacity
            onPress={() => router.push('/')}
            style={[styles.shopBtn, { backgroundColor: colors.primary }]}
          >
            <Text style={styles.shopBtnText}>🌱 Browse Plants</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <Navbar title="CART" />

      <FlatList
        data={cart}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CartItem item={item} colors={colors} onUpdate={updateQuantity} />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 16, gap: 12, paddingBottom: 24 }}
        ListFooterComponent={
          <View style={[styles.summary, { backgroundColor: colors.cardBg, borderColor: colors.border }]}>
            <Text style={[styles.summaryTitle, { color: colors.text }]}>🧾 Order Summary</Text>

            {cart.map((item) => (
              <View key={item.id} style={styles.summaryRow}>
                <Text
                  style={[styles.summaryItemName, { color: colors.textSecondary }]}
                  numberOfLines={1}
                >
                  {item.name} ({item.quantity}x)
                </Text>
                <Text style={[styles.summaryItemPrice, { color: colors.textSecondary }]}>
                  {formatPrice(item.price * item.quantity)}
                </Text>
              </View>
            ))}

            <View style={[styles.summaryDivider, { backgroundColor: colors.border }]} />

            <View style={styles.summaryRow}>
              <Text style={[styles.summaryTotal, { color: colors.text }]}>Total</Text>
              <Text style={[styles.summaryTotalPrice, { color: colors.primary }]}>
                {formatPrice(cartTotal)}
              </Text>
            </View>

            <TouchableOpacity
              onPress={handleCheckout}
              style={[styles.checkoutBtn, { backgroundColor: colors.btnPrimary }]}
              activeOpacity={0.8}
            >
              <Text style={styles.checkoutBtnText}>🌿 Checkout Now</Text>
            </TouchableOpacity>
          </View>
        }
      />

      {/* Success Modal */}
      <Modal visible={successModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalBox, { backgroundColor: colors.cardBg }]}>
            <Text style={styles.modalEmoji}>🎉</Text>
            <Text style={[styles.modalTitle, { color: colors.text }]}>Order Placed!</Text>
            <Text style={[styles.modalTxId, { color: colors.textSecondary }]}>Transaction ID</Text>
            <Text style={[styles.modalTxCode, { color: colors.primary }]}>{lastTxId}</Text>
            <Text style={[styles.modalMsg, { color: colors.textSecondary }]}>
              Your plants are on their way 🌱
            </Text>
            <TouchableOpacity
              onPress={() => {
                setSuccessModal(false);
                router.push('/history');
              }}
              style={[styles.modalBtn, { backgroundColor: colors.primary }]}
            >
              <Text style={styles.modalBtnText}>View History</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setSuccessModal(false)}>
              <Text style={[styles.modalDismiss, { color: colors.textMuted }]}>
                Continue Shopping
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },

  // Cart Item
  item: {
    flexDirection: 'row',
    borderRadius: 16,
    borderWidth: 1,
    padding: 12,
    gap: 12,
    alignItems: 'center',
  },
  itemImage: { width: 70, height: 70, borderRadius: 10, backgroundColor: '#C8E6C9' },
  itemDetails: { flex: 1, gap: 3 },
  itemName: { fontSize: 13, fontWeight: '700', lineHeight: 18 },
  itemUnitPrice: { fontSize: 11 },
  itemSubtotal: { fontSize: 13, fontWeight: '800', marginTop: 2 },

  // Quantity Control
  qtyControl: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  qtyBtn: { width: 30, height: 30, borderRadius: 15, justifyContent: 'center', alignItems: 'center' },
  qtyBtnText: { fontSize: 18, fontWeight: '700', lineHeight: 22 },
  qtyValue: { fontSize: 16, fontWeight: '800', minWidth: 24, textAlign: 'center' },

  // Summary
  summary: { marginTop: 8, borderRadius: 20, borderWidth: 1, padding: 20, gap: 8 },
  summaryTitle: { fontSize: 16, fontWeight: '800', marginBottom: 4 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  summaryItemName: { fontSize: 13, flex: 1, marginRight: 8 },
  summaryItemPrice: { fontSize: 13, fontWeight: '600' },
  summaryDivider: { height: 1, marginVertical: 8 },
  summaryTotal: { fontSize: 16, fontWeight: '800' },
  summaryTotalPrice: { fontSize: 18, fontWeight: '900' },
  checkoutBtn: { marginTop: 12, paddingVertical: 14, borderRadius: 14, alignItems: 'center' },
  checkoutBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '800' },

  // Empty State
  emptyState: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12, paddingHorizontal: 40 },
  emptyEmoji: { fontSize: 64 },
  emptyTitle: { fontSize: 20, fontWeight: '800' },
  emptySubtitle: { fontSize: 14, textAlign: 'center' },
  shopBtn: { paddingHorizontal: 28, paddingVertical: 14, borderRadius: 30, marginTop: 8 },
  shopBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: '800' },

  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  modalBox: { borderRadius: 24, padding: 32, alignItems: 'center', gap: 8, width: '100%' },
  modalEmoji: { fontSize: 56, marginBottom: 8 },
  modalTitle: { fontSize: 24, fontWeight: '900' },
  modalTxId: { fontSize: 13, marginTop: 8 },
  modalTxCode: { fontSize: 28, fontWeight: '900', letterSpacing: 4 },
  modalMsg: { fontSize: 14, textAlign: 'center', marginTop: 4 },
  modalBtn: { paddingHorizontal: 40, paddingVertical: 14, borderRadius: 30, marginTop: 16 },
  modalBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: '800' },
  modalDismiss: { fontSize: 13, marginTop: 12, textDecorationLine: 'underline' },
});