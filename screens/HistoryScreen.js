import React, { useState, useMemo } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  FlatList, StyleSheet, Modal,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useApp } from '../context/AppContext';
import { formatPrice } from '../data/products';
import Navbar from '../components/Navbar';

export default function HistoryScreen() {
  const { colors, history } = useApp();
  const router = useRouter();
  const [filterQuery, setFilterQuery] = useState('');
  const [showFilter, setShowFilter] = useState(false);
  const [sortOrder, setSortOrder] = useState('newest');

  const filteredHistory = useMemo(() => {
    let result = [...history];

    if (filterQuery.trim()) {
      result = result.filter((tx) =>
        tx.transactionId.toLowerCase().includes(filterQuery.trim().toLowerCase())
      );
    }

    switch (sortOrder) {
      case 'oldest':
        result = result.reverse();
        break;
      case 'asc':
        result = result.sort((a, b) => a.transactionId.localeCompare(b.transactionId));
        break;
      case 'desc':
        result = result.sort((a, b) => b.transactionId.localeCompare(a.transactionId));
        break;
    }

    return result;
  }, [history, filterQuery, sortOrder]);

  const handleViewDetail = (item) => {
    router.push({
      pathname: '/history-detail',
      params: { transaction: JSON.stringify(item) },
    });
  };

  const renderTransaction = ({ item }) => (
    <View style={[styles.txCard, { backgroundColor: colors.cardBg, borderColor: colors.border }]}>
      <View style={styles.txHeader}>
        <View style={[styles.txIdBadge, { backgroundColor: colors.primary + '22' }]}>
          <Text style={[styles.txIdLabel, { color: colors.primary }]}>TXN</Text>
          <Text style={[styles.txIdValue, { color: colors.primary }]}>{item.transactionId}</Text>
        </View>
        <Text style={[styles.txDate, { color: colors.textMuted }]}>{item.date}</Text>
      </View>

      <Text style={[styles.txItemsCount, { color: colors.textSecondary }]}>
        {item.items.reduce((sum, i) => sum + i.quantity, 0)} plant(s) · {item.items.length} variety
      </Text>

      <View style={styles.txFooter}>
        <Text style={[styles.txTotalLabel, { color: colors.textSecondary }]}>Total</Text>
        <Text style={[styles.txTotal, { color: colors.primary }]}>{formatPrice(item.total)}</Text>
      </View>

      <TouchableOpacity
        onPress={() => handleViewDetail(item)}
        style={[styles.detailBtn, { backgroundColor: colors.primaryLight }]}
        activeOpacity={0.8}
      >
        <Text style={styles.detailBtnText}>View Detail →</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <Navbar title="HISTORY" />

      {/* Filter Bar */}
      <View style={[styles.filterBar, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <View style={[styles.searchBox, { backgroundColor: colors.inputBg, borderColor: colors.border }]}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            value={filterQuery}
            onChangeText={setFilterQuery}
            placeholder="Filter by transaction ID..."
            placeholderTextColor={colors.textMuted}
            style={[styles.searchInput, { color: colors.text }]}
            autoCapitalize="characters"
          />
          {filterQuery.length > 0 && (
            <TouchableOpacity onPress={() => setFilterQuery('')}>
              <Text style={[styles.clearBtn, { color: colors.textMuted }]}>✕</Text>
            </TouchableOpacity>
          )}
        </View>

        <TouchableOpacity
          onPress={() => setShowFilter(true)}
          style={[styles.sortBtn, { backgroundColor: colors.primary }]}
          activeOpacity={0.8}
        >
          <Text style={styles.sortBtnText}>⇅</Text>
        </TouchableOpacity>
      </View>

      {/* Results info */}
      {(filterQuery || sortOrder !== 'newest') && (
        <View style={[styles.resultsInfo, { backgroundColor: colors.inputBg }]}>
          <Text style={[styles.resultsText, { color: colors.textSecondary }]}>
            {filteredHistory.length} result(s) found{filterQuery ? ` for "${filterQuery}"` : ''}
          </Text>
        </View>
      )}

      {/* List or Empty State */}
      {filteredHistory.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyEmoji}>{history.length === 0 ? '📜' : '🔎'}</Text>
          <Text style={[styles.emptyTitle, { color: colors.text }]}>
            {history.length === 0 ? 'No transactions yet' : 'No results found'}
          </Text>
          <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
            {history.length === 0
              ? 'Complete a purchase to see your history'
              : 'Try a different transaction ID'}
          </Text>
        </View>
      ) : (
        <FlatList
          data={filteredHistory}
          keyExtractor={(item) => item.transactionId}
          renderItem={renderTransaction}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* Sort Modal */}
      <Modal visible={showFilter} transparent animationType="slide">
        <TouchableOpacity
          style={styles.modalOverlay}
          onPress={() => setShowFilter(false)}
          activeOpacity={1}
        >
          <View style={[styles.sortSheet, { backgroundColor: colors.cardBg }]}>
            <Text style={[styles.sortSheetTitle, { color: colors.text }]}>Sort By</Text>
            {[
              { key: 'newest', label: '🕐 Newest First' },
              { key: 'oldest', label: '🕙 Oldest First' },
              { key: 'asc',    label: '↑ ID: A → Z'    },
              { key: 'desc',   label: '↓ ID: Z → A'    },
            ].map((opt) => (
              <TouchableOpacity
                key={opt.key}
                onPress={() => { setSortOrder(opt.key); setShowFilter(false); }}
                style={[
                  styles.sortOption,
                  { borderColor: colors.border },
                  sortOrder === opt.key && { backgroundColor: colors.primary + '22' },
                ]}
              >
                <Text style={[styles.sortOptionText, { color: colors.text }]}>{opt.label}</Text>
                {sortOrder === opt.key && (
                  <Text style={{ color: colors.primary, fontWeight: '800' }}>✓</Text>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },

  // Filter Bar
  filterBar: {
    flexDirection: 'row',
    paddingHorizontal: 16, paddingVertical: 12,
    gap: 10, borderBottomWidth: 1,
  },
  searchBox: {
    flex: 1, flexDirection: 'row', alignItems: 'center',
    borderRadius: 12, borderWidth: 1,
    paddingHorizontal: 12, height: 44, gap: 8,
  },
  searchIcon: { fontSize: 14 },
  searchInput: { flex: 1, fontSize: 14, fontWeight: '500' },
  clearBtn: { fontSize: 14, paddingHorizontal: 4 },
  sortBtn: { width: 44, height: 44, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  sortBtnText: { color: '#FFFFFF', fontSize: 20, fontWeight: '700' },

  resultsInfo: { paddingHorizontal: 20, paddingVertical: 8 },
  resultsText: { fontSize: 12 },

  // Transaction Card
  listContent: { padding: 16, gap: 12, paddingBottom: 32 },
  txCard: { borderRadius: 16, borderWidth: 1, padding: 16, gap: 8 },
  txHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  txIdBadge: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 10, paddingVertical: 5,
    borderRadius: 8, gap: 6,
  },
  txIdLabel: { fontSize: 10, fontWeight: '600', opacity: 0.7 },
  txIdValue: { fontSize: 16, fontWeight: '900', letterSpacing: 1.5 },
  txDate: { fontSize: 11 },
  txItemsCount: { fontSize: 12 },
  txFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  txTotalLabel: { fontSize: 13 },
  txTotal: { fontSize: 18, fontWeight: '900' },
  detailBtn: { paddingVertical: 10, borderRadius: 10, alignItems: 'center', marginTop: 4 },
  detailBtnText: { color: '#FFFFFF', fontSize: 13, fontWeight: '800' },

  // Empty State
  emptyState: {
    flex: 1, justifyContent: 'center', alignItems: 'center',
    gap: 12, paddingHorizontal: 40,
  },
  emptyEmoji: { fontSize: 64 },
  emptyTitle: { fontSize: 20, fontWeight: '800' },
  emptySubtitle: { fontSize: 14, textAlign: 'center' },

  // Sort Modal
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  sortSheet: { borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, gap: 10 },
  sortSheetTitle: { fontSize: 17, fontWeight: '800', marginBottom: 8 },
  sortOption: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingVertical: 14, paddingHorizontal: 16,
    borderRadius: 12, borderWidth: 1,
  },
  sortOptionText: { fontSize: 15, fontWeight: '500' },
});