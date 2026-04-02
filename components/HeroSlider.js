import React, { useRef, useState, useEffect, useCallback } from 'react';
import { View, Text, Image, FlatList, Dimensions, StyleSheet, TouchableOpacity } from 'react-native';
import { useApp } from '../context/AppContext';
import { formatPrice } from '../data/products';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const SLIDE_WIDTH = SCREEN_WIDTH - 32;
const AUTO_SCROLL_INTERVAL = 3500;

export default function HeroSlider({ products }) {
  const { colors, addToCart, toggleWishlist, isInWishlist } = useApp();
  const flatListRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const intervalRef = useRef(null);

  const scrollToIndex = useCallback((index) => {
    flatListRef.current?.scrollToOffset({ offset: index * SLIDE_WIDTH, animated: true });
  }, []);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => {
        const next = (prev + 1) % products.length;
        scrollToIndex(next);
        return next;
      });
    }, AUTO_SCROLL_INTERVAL);
    return () => clearInterval(intervalRef.current);
  }, [products.length, scrollToIndex]);

  const handleMomentumScrollEnd = (event) => {
    const index = Math.round(event.nativeEvent.contentOffset.x / SLIDE_WIDTH);
    setActiveIndex(index);
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => {
        const next = (prev + 1) % products.length;
        scrollToIndex(next);
        return next;
      });
    }, AUTO_SCROLL_INTERVAL);
  };

  const renderSlide = ({ item }) => {
    const wishlisted = isInWishlist(item.id);
    return (
      <View style={[styles.slide, { width: SLIDE_WIDTH }]}>
        <Image source={{ uri: item.image }} style={styles.slideImage} resizeMode="cover" />
        <View style={styles.overlay}>
          {item.tag && (
            <View style={styles.tag}>
              <Text style={styles.tagText}>{item.tag}</Text>
            </View>
          )}
          <View style={styles.slideInfo}>
            <Text style={styles.slideName} numberOfLines={1}>{item.name}</Text>
            <View style={styles.slidePriceRow}>
              <Text style={styles.slidePrice}>{formatPrice(item.price)}</Text>
              {item.originalPrice && (
                <Text style={styles.slideOriginalPrice}>{formatPrice(item.originalPrice)}</Text>
              )}
            </View>
          </View>
          <View style={styles.slideActions}>
            <TouchableOpacity onPress={() => toggleWishlist(item)} style={styles.slideWishBtn} activeOpacity={0.8}>
              <Text style={{ fontSize: 16, color: wishlisted ? '#F4A261' : '#FFFFFF' }}>
                {wishlisted ? '★' : '☆'}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => addToCart(item)} style={styles.slideCartBtn} activeOpacity={0.8}>
              <Text style={styles.slideCartBtnText}>+ Add to Cart</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={renderSlide}
        horizontal
        pagingEnabled
        snapToInterval={SLIDE_WIDTH}
        decelerationRate="fast"
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleMomentumScrollEnd}
        style={{ borderRadius: 20, overflow: 'hidden' }}
      />
      <View style={styles.dots}>
        {products.map((_, i) => (
          <TouchableOpacity key={i} onPress={() => { scrollToIndex(i); setActiveIndex(i); }}>
            <View style={[styles.dot, { backgroundColor: i === activeIndex ? colors.primary : colors.border, width: i === activeIndex ? 22 : 8 }]} />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginHorizontal: 16, marginBottom: 8 },
  slide: { height: 220, borderRadius: 20, overflow: 'hidden', position: 'relative' },
  slideImage: { width: '100%', height: '100%', backgroundColor: '#C8E6C9' },
  overlay: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    padding: 14, paddingTop: 40, backgroundColor: 'rgba(10, 26, 15, 0.65)',
  },
  tag: {
    position: 'absolute', top: -100, right: 10,
    backgroundColor: '#E63946', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20,
  },
  tagText: { color: '#FFFFFF', fontSize: 11, fontWeight: '800' },
  slideInfo: { marginBottom: 10 },
  slideName: { color: '#FFFFFF', fontSize: 17, fontWeight: '800' },
  slidePriceRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 4 },
  slidePrice: { color: '#74C69D', fontSize: 15, fontWeight: '800' },
  slideOriginalPrice: { color: 'rgba(255,255,255,0.5)', fontSize: 12, textDecorationLine: 'line-through' },
  slideActions: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  slideWishBtn: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center', alignItems: 'center',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.3)',
  },
  slideCartBtn: {
    flex: 1, height: 36, borderRadius: 18,
    backgroundColor: '#52B788', justifyContent: 'center', alignItems: 'center',
  },
  slideCartBtnText: { color: '#FFFFFF', fontSize: 13, fontWeight: '800' },
  dots: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 10, gap: 5 },
  dot: { height: 8, borderRadius: 4 },
});