import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import Navbar from '../components/Navbar';
import HeroSlider from '../components/HeroSlider';
import ProductCard from '../components/ProductCard';
import { useApp } from '../context/AppContext';
import { FEATURED_PRODUCTS, PRODUCTS } from '../data/products';

export default function HomeScreen() {
  const { colors } = useApp();

  const ListHeader = () => (
    <View>
      <View style={[styles.welcomeBanner, { backgroundColor: colors.primary }]}>
        <Text style={styles.welcomeText}>🌿 Welcome to Botanica</Text>
        <Text style={styles.welcomeSubtext}>Discover rare & exotic plants</Text>
      </View>
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>✦ Featured Collection</Text>
        <Text style={[styles.sectionSubtitle, { color: colors.textSecondary }]}>Limited edition, limited time</Text>
      </View>
      <HeroSlider products={FEATURED_PRODUCTS} />
      <View style={[styles.sectionHeader, { marginTop: 12 }]}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>🌱 Our Collection</Text>
        <Text style={[styles.sectionSubtitle, { color: colors.textSecondary }]}>{PRODUCTS.length} rare plants available</Text>
      </View>
    </View>
  );

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <Navbar title="BOTANICA" />
      <FlatList
        data={PRODUCTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ flex: 1, maxWidth: '50%' }}>
            <ProductCard product={item} />
          </View>
        )}
        numColumns={2}
        ListHeaderComponent={<ListHeader />}
        contentContainerStyle={styles.productGrid}
        showsVerticalScrollIndicator={false}
        columnWrapperStyle={styles.columnWrapper}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  welcomeBanner: { paddingHorizontal: 20, paddingVertical: 16 },
  welcomeText: { color: '#D8F3DC', fontSize: 16, fontWeight: '800', letterSpacing: 0.5 },
  welcomeSubtext: { color: '#74C69D', fontSize: 12, marginTop: 2, fontStyle: 'italic' },
  sectionHeader: { paddingHorizontal: 20, paddingVertical: 14 },
  sectionTitle: { fontSize: 17, fontWeight: '800', letterSpacing: 0.5 },
  sectionSubtitle: { fontSize: 12, marginTop: 2 },
  productGrid: { paddingBottom: 24 },
  columnWrapper: { paddingHorizontal: 10 },
});