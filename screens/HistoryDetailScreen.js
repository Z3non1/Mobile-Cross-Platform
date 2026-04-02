import React from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useApp } from '../context/AppContext';
import { formatPrice } from '../data/products';
import Navbar from '../components/Navbar';

export default function HistoryDetailScreen() {
  const { colors } = useApp();
  const router = useRouter();
  const params = useLocalSearchParams();

  // Parse transaction dari params yang dikirim sebagai JSON string
  const transaction = params.transaction ? JSON.parse(params.transaction) : null;

  if (!transaction) {
    return (
      <View style={[styles.screen, { backgroundColor: colors.background }]}>
        <Navbar title="ORDER DETAIL" />
        <View style={styles.emptyState}>
          <Text style={styles.emptyEmoji}>❌</Text>
          <Text style={[styles.emptyTitle, { color: colors.text }]}>Transaction not found</Text>
          <TouchableOpacity
            onPress={() => router.back()}
            style={[styles.backBtnFallback, { backgroundColor: colors.primary }]}
          >
            <Text style={styles.backBtnFallbackText}>← Go Back</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <Navbar title="ORDER DETAIL" />

      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>

        {/* Back Button */}
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn} activeOpacity={0.7}>
          <Text style={[styles.backBtnText, { color: colors.primary }]}>← Back to History</Text>
        </TouchableOpacity>

        {/* Transaction Header Card */}
        <View style={[styles.txHeader, { backgroundColor: colors.cardBg, borderColor: colors.border }]}>
          <View style={styles.txIdRow}>
            <Text style={styles.txIcon}>🧾</Text>
            <View>
              <Text style={[styles.txIdLabel, { color: colors.textSecondary }]}>Transaction ID</Text>
              <Text style={[styles.txIdValue, { color: colors.primary }]}>
                {transaction.transactionId}
              </Text>
            </View>
          </View>

          <View style={[styles.txDivider, { backgroundColor: colors.border }]} />

          <View style={styles.txMetaRow}>
            <View style={styles.txMeta}>
              <Text style={[styles.txMetaLabel, { color: colors.textMuted }]}>Date</Text>
              <Text style={[styles.txMetaValue, { color: colors.text }]}>{transaction.date}</Text>
            </View>
            <View style={styles.txMeta}>
              <Text style={[styles.txMetaLabel, { color: colors.textMuted }]}>Status</Text>
              <View style={[styles.statusBadge, { backgroundColor: colors.success + '22' }]}>
                <Text style={[styles.statusText, { color: colors.success }]}>✓ Completed</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Plants Ordered */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>🌱 Plants Ordered</Text>

        <View style={[styles.productsCard, { backgroundColor: colors.cardBg, borderColor: colors.border }]}>
          {transaction.items.map((item, index) => (
            <View key={item.id}>
              <View style={styles.productRow}>
                <Image
                  source={{ uri: item.image }}
                  style={styles.productImage}
                  resizeMode="cover"
                />
                <View style={styles.productInfo}>
                  <Text style={[styles.productName, { color: colors.text }]} numberOfLines={2}>
                    {item.name}
                  </Text>
                  <Text style={[styles.productUnit, { color: colors.textSecondary }]}>
                    {formatPrice(item.price)} × {item.quantity}
                  </Text>
                </View>
                <Text style={[styles.productSubtotal, { color: colors.primary }]}>
                  {formatPrice(item.price * item.quantity)}
                </Text>
              </View>
              {index < transaction.items.length - 1 && (
                <View style={[styles.itemDivider, { backgroundColor: colors.divider }]} />
              )}
            </View>
          ))}
        </View>

        {/* Price Breakdown */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>💰 Price Breakdown</Text>

        <View style={[styles.breakdownCard, { backgroundColor: colors.cardBg, borderColor: colors.border }]}>
          {transaction.items.map((item) => (
            <View key={item.id} style={styles.breakdownRow}>
              <Text
                style={[styles.breakdownName, { color: colors.textSecondary }]}
                numberOfLines={1}
              >
                {item.name} ({item.quantity}x)
              </Text>
              <Text style={[styles.breakdownPrice, { color: colors.textSecondary }]}>
                = {formatPrice(item.price * item.quantity)}
              </Text>
            </View>
          ))}

          <View style={[styles.breakdownDivider, { backgroundColor: colors.border }]} />

          <View style={styles.totalRow}>
            <Text style={[styles.totalLabel, { color: colors.text }]}>Total Paid</Text>
            <Text style={[styles.totalValue, { color: colors.primary }]}>
              {formatPrice(transaction.total)}
            </Text>
          </View>
        </View>

        {/* Footer Note */}
        <View style={[styles.footerNote, { backgroundColor: colors.primary + '11' }]}>
          <Text style={styles.footerEmoji}>🌿</Text>
          <Text style={[styles.footerText, { color: colors.textSecondary }]}>
            Thank you for growing with Botanica! Your rare plants will be carefully packaged and delivered.
          </Text>
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  container: { padding: 16, paddingBottom: 40, gap: 12 },

  // Back Button
  backBtn: { paddingVertical: 4, marginBottom: 4 },
  backBtnText: { fontSize: 14, fontWeight: '700' },

  // Transaction Header
  txHeader: { borderRadius: 16, borderWidth: 1, padding: 16, gap: 12 },
  txIdRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  txIcon: { fontSize: 32 },
  txIdLabel: { fontSize: 11, fontWeight: '500' },
  txIdValue: { fontSize: 26, fontWeight: '900', letterSpacing: 2 },
  txDivider: { height: 1 },
  txMetaRow: { flexDirection: 'row', justifyContent: 'space-between' },
  txMeta: { gap: 4 },
  txMetaLabel: { fontSize: 11 },
  txMetaValue: { fontSize: 13, fontWeight: '600' },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  statusText: { fontSize: 11, fontWeight: '700' },

  sectionTitle: { fontSize: 15, fontWeight: '800', marginTop: 8 },

  // Products Card
  productsCard: { borderRadius: 16, borderWidth: 1, overflow: 'hidden' },
  productRow: { flexDirection: 'row', alignItems: 'center', padding: 14, gap: 12 },
  productImage: { width: 60, height: 60, borderRadius: 10, backgroundColor: '#C8E6C9' },
  productInfo: { flex: 1, gap: 4 },
  productName: { fontSize: 13, fontWeight: '700', lineHeight: 18 },
  productUnit: { fontSize: 12 },
  productSubtotal: { fontSize: 14, fontWeight: '800' },
  itemDivider: { height: 1, marginHorizontal: 14 },

  // Price Breakdown
  breakdownCard: { borderRadius: 16, borderWidth: 1, padding: 16, gap: 10 },
  breakdownRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  breakdownName: { fontSize: 13, flex: 1, marginRight: 8 },
  breakdownPrice: { fontSize: 13, fontWeight: '600' },
  breakdownDivider: { height: 1 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  totalLabel: { fontSize: 16, fontWeight: '800' },
  totalValue: { fontSize: 22, fontWeight: '900' },

  // Footer Note
  footerNote: {
    flexDirection: 'row', borderRadius: 16,
    padding: 16, gap: 12, alignItems: 'flex-start', marginTop: 8,
  },
  footerEmoji: { fontSize: 24 },
  footerText: { flex: 1, fontSize: 13, lineHeight: 19 },

  // Fallback Empty State
  emptyState: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 16 },
  emptyEmoji: { fontSize: 48 },
  emptyTitle: { fontSize: 18, fontWeight: '700' },
  backBtnFallback: { paddingHorizontal: 28, paddingVertical: 12, borderRadius: 30, marginTop: 8 },
  backBtnFallbackText: { color: '#FFFFFF', fontSize: 15, fontWeight: '800' },
});