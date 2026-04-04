import React from 'react';
import { View, Text, TouchableOpacity, Switch, StyleSheet } from 'react-native';
import { DrawerContentScrollView } from '@react-navigation/drawer';
import { useRouter, usePathname } from 'expo-router';
import { useApp } from '../context/AppContext';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const NAV_ITEMS = [
  { name: 'Home',     icon: '🏡', route: '/'         },
  { name: 'My Garden', icon: '🪴', route: '/my-garden' },
  { name: 'Wishlist', icon: '💚', route: '/wishlist'  },
  { name: 'History',  icon: '📜', route: '/history'   },
  { name: 'Profile',  icon: '🌸', route: '/profile'   },
];

export default function Sidebar(props) {
  const { colors, isDarkMode, toggleDarkMode, wishlist } = useApp();
  const router = useRouter();
  const pathname = usePathname();
  const insets = useSafeAreaInsets();
  const { navigation } = props;

  const handleNavigate = (route) => {
    router.push(route);
    navigation.closeDrawer();
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.sidebar }]}>
      <View style={[styles.brand, { paddingTop: insets.top + 20 }]}>
        <Text style={styles.brandEmoji}>🌿</Text>
        <Text style={styles.brandName}>BOTANICA</Text>
        <Text style={styles.brandTagline}>Rare & Exotic Plants</Text>
        <View style={styles.brandDivider} />
      </View>

      <DrawerContentScrollView {...props} scrollEnabled={false} contentContainerStyle={styles.navContainer}>
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.route || (item.route === '/' && pathname === '/index');
          return (
            <TouchableOpacity
              key={item.route}
              onPress={() => handleNavigate(item.route)}
              style={[styles.navItem, isActive && styles.navItemActive]}
              activeOpacity={0.7}
            >
              <Text style={styles.navIcon}>{item.icon}</Text>
              <Text style={[styles.navLabel, { color: colors.sidebarText }, isActive && styles.navLabelActive]}>
                {item.name}
              </Text>
              {item.route === '/wishlist' && wishlist.length > 0 && (
                <View style={styles.navBadge}>
                  <Text style={styles.navBadgeText}>{wishlist.length}</Text>
                </View>
              )}
              {isActive && <View style={styles.activeIndicator} />}
            </TouchableOpacity>
          );
        })}

        <View style={styles.separator} />

        <View style={styles.darkModeRow}>
          <Text style={styles.darkModeIcon}>{isDarkMode ? '🌙' : '☀️'}</Text>
          <Text style={[styles.darkModeLabel, { color: colors.sidebarText }]}>Dark Theme</Text>
          <Switch
            value={isDarkMode}
            onValueChange={toggleDarkMode}
            trackColor={{ false: '#4A6741', true: '#52B788' }}
            thumbColor={isDarkMode ? '#D8F3DC' : '#FFFFFF'}
          />
        </View>
      </DrawerContentScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + 16 }]}>
        <Text style={styles.footerText}>🌱 Grow Something Beautiful</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  brand: { paddingHorizontal: 24, paddingBottom: 20 },
  brandEmoji: { fontSize: 40, marginBottom: 6 },
  brandName: { fontSize: 26, fontWeight: '900', color: '#D8F3DC', letterSpacing: 3 },
  brandTagline: { fontSize: 12, color: '#74C69D', letterSpacing: 1, marginTop: 2, fontStyle: 'italic' },
  brandDivider: { width: '100%', height: 1, backgroundColor: '#1B3A28', marginTop: 20 },
  navContainer: { paddingTop: 10, paddingHorizontal: 12 },
  navItem: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 14, paddingHorizontal: 16,
    borderRadius: 12, marginVertical: 2,
  },
  navItemActive: {
    backgroundColor: 'rgba(82, 183, 136, 0.15)',
    borderLeftWidth: 3, borderLeftColor: '#52B788',
  },
  navIcon: { fontSize: 20, marginRight: 14, width: 26, textAlign: 'center' },
  navLabel: { fontSize: 15, fontWeight: '600', flex: 1, letterSpacing: 0.5 },
  navLabelActive: { color: '#74C69D', fontWeight: '800' },
  activeIndicator: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#52B788' },
  navBadge: {
    backgroundColor: '#E63946', borderRadius: 10,
    minWidth: 20, height: 20,
    justifyContent: 'center', alignItems: 'center',
    paddingHorizontal: 5, marginRight: 8,
  },
  navBadgeText: { color: '#fff', fontSize: 10, fontWeight: '800' },
  separator: { height: 1, backgroundColor: '#1B3A28', marginVertical: 16, marginHorizontal: 4 },
  darkModeRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 12, paddingHorizontal: 16, borderRadius: 12,
  },
  darkModeIcon: { fontSize: 20, marginRight: 14, width: 26, textAlign: 'center' },
  darkModeLabel: { fontSize: 15, fontWeight: '600', flex: 1, letterSpacing: 0.5 },
  footer: { paddingHorizontal: 24, paddingTop: 16, borderTopWidth: 1, borderTopColor: '#1B3A28' },
  footerText: { color: '#4A6741', fontSize: 12, fontStyle: 'italic' },
});