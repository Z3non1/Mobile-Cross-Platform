import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import { useApp } from '../context/AppContext';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function Navbar({ title }) {
  const navigation = useNavigation();
  const router = useRouter();
  const { colors, cartCount } = useApp();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.navbar, { backgroundColor: colors.navbar, paddingTop: insets.top + 8 }]}>
      <TouchableOpacity onPress={() => navigation.openDrawer()} style={styles.iconBtn} activeOpacity={0.7}>
        <View style={[styles.hamburgerLine, { backgroundColor: colors.navbarText }]} />
        <View style={[styles.hamburgerLine, { backgroundColor: colors.navbarText, width: 18 }]} />
        <View style={[styles.hamburgerLine, { backgroundColor: colors.navbarText }]} />
      </TouchableOpacity>

      <View style={styles.titleContainer}>
        <Text style={styles.leafAccent}>🌿</Text>
        <Text style={[styles.title, { color: colors.navbarText }]}>{title || 'BOTANICA'}</Text>
      </View>

      <TouchableOpacity onPress={() => router.push('/cart')} style={styles.cartBtn} activeOpacity={0.7}>
        <Text style={styles.cartIcon}>🛒</Text>
        {cartCount > 0 && (
          <View style={[styles.badge, { backgroundColor: colors.badge }]}>
            <Text style={styles.badgeText}>{cartCount > 99 ? '99+' : cartCount}</Text>
          </View>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  navbar: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16, paddingBottom: 12,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25, shadowRadius: 4, elevation: 6,
  },
  iconBtn: { width: 40, height: 40, justifyContent: 'center', gap: 5 },
  hamburgerLine: { height: 2, width: 24, borderRadius: 2 },
  titleContainer: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  leafAccent: { fontSize: 18 },
  title: { fontSize: 18, fontWeight: '800', letterSpacing: 2 },
  cartBtn: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center', position: 'relative' },
  cartIcon: { fontSize: 22 },
  badge: {
    position: 'absolute', top: 0, right: 0,
    minWidth: 18, height: 18, borderRadius: 9,
    justifyContent: 'center', alignItems: 'center', paddingHorizontal: 4,
  },
  badgeText: { color: '#FFFFFF', fontSize: 10, fontWeight: '800' },
});