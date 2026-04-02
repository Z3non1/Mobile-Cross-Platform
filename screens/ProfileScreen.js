import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';
import { useApp } from '../context/AppContext';
import Navbar from '../components/Navbar';

const STUDENT_PROFILE = {
  name: 'Reynard Geovanni Gozali',
  nim: '00000090179',
  class: 'IF670_B',
  avatar: 'https://picsum.photos/seed/student-profile/400/400',
  bio: 'Informatics Student',
};

export default function ProfileScreen() {
  const { colors, wishlist, history, cart } = useApp();

  const stats = [
    { label: 'Wishlisted', icon: '💚', value: wishlist.length },
    { label: 'Orders',     icon: '📦', value: history.length },
    { label: 'In Cart',    icon: '🛒', value: cart.length },
  ];

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <Navbar title="PROFILE" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.container}>

        <View style={[styles.profileCard, { backgroundColor: colors.cardBg, borderColor: colors.border }]}>
          <View style={styles.avatarContainer}>
            <View style={[styles.avatarRing, { borderColor: colors.primary }]}>
              <Image source={{ uri: STUDENT_PROFILE.avatar }} style={styles.avatar} resizeMode="cover" />
            </View>
            <View style={[styles.avatarBadge, { backgroundColor: colors.primary }]}>
              <Text style={styles.avatarBadgeText}>🌱</Text>
            </View>
          </View>
          <Text style={[styles.studentName, { color: colors.text }]}>{STUDENT_PROFILE.name}</Text>
          <Text style={[styles.studentNim, { color: colors.textSecondary }]}>NIM: {STUDENT_PROFILE.nim}</Text>
          <Text style={[styles.studentClass, { color: colors.textMuted }]}>{STUDENT_PROFILE.class}</Text>
          <View style={[styles.bioDivider, { backgroundColor: colors.border }]} />
          <Text style={[styles.bio, { color: colors.textSecondary }]}>{STUDENT_PROFILE.bio}</Text>
        </View>

        <View style={styles.statsRow}>
          {stats.map((stat, i) => (
            <View key={i} style={[styles.statCard, { backgroundColor: colors.cardBg, borderColor: colors.border }]}>
              <Text style={styles.statIcon}>{stat.icon}</Text>
              <Text style={[styles.statValue, { color: colors.primary }]}>{stat.value}</Text>
              <Text style={[styles.statLabel, { color: colors.textMuted }]}>{stat.label}</Text>
            </View>
          ))}
        </View>

        <View style={[styles.courseCard, { backgroundColor: colors.primary + '15', borderColor: colors.primary + '30' }]}>
          <Text style={[styles.courseTitle, { color: colors.primary }]}>📚 Course Information</Text>
          {[
            ['Subject',   'IF670L - Cross Mobile Platform'],
            ['Lecturer',  'Vincentius Kurniawan'],
            ['Semester',  'Even 2025/2026'],
            ['Type',      'UTS — Take Home Test'],
          ].map(([label, value]) => (
            <View key={label} style={styles.courseRow}>
              <Text style={[styles.courseLabel, { color: colors.textSecondary }]}>{label}</Text>
              <Text style={[styles.courseValue, { color: colors.text }]}>{value}</Text>
            </View>
          ))}
        </View>

        <Text style={[styles.footer, { color: colors.textMuted }]}>🌱 BOTANICA • All Rights Reserved 2026</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  container: { padding: 20, gap: 16, paddingBottom: 40 },
  profileCard: { borderRadius: 24, borderWidth: 1, padding: 24, alignItems: 'center', gap: 8 },
  avatarContainer: { position: 'relative', marginBottom: 8 },
  avatarRing: { width: 110, height: 110, borderRadius: 55, borderWidth: 3, padding: 3 },
  avatar: { width: '100%', height: '100%', borderRadius: 55, backgroundColor: '#C8E6C9' },
  avatarBadge: { position: 'absolute', bottom: 0, right: 0, width: 30, height: 30, borderRadius: 15, justifyContent: 'center', alignItems: 'center' },
  avatarBadgeText: { fontSize: 16 },
  studentName: { fontSize: 22, fontWeight: '900', textAlign: 'center' },
  studentNim: { fontSize: 15, fontWeight: '600', letterSpacing: 1 },
  studentClass: { fontSize: 13, fontStyle: 'italic' },
  bioDivider: { width: '80%', height: 1, marginVertical: 4 },
  bio: { fontSize: 13, textAlign: 'center', lineHeight: 19, fontStyle: 'italic' },
  statsRow: { flexDirection: 'row', gap: 10 },
  statCard: { flex: 1, borderRadius: 16, borderWidth: 1, padding: 14, alignItems: 'center', gap: 6 },
  statIcon: { fontSize: 22 },
  statValue: { fontSize: 22, fontWeight: '900' },
  statLabel: { fontSize: 11, textAlign: 'center' },
  courseCard: { borderRadius: 16, borderWidth: 1, padding: 16, gap: 10 },
  courseTitle: { fontSize: 15, fontWeight: '800', marginBottom: 4 },
  courseRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 },
  courseLabel: { fontSize: 12, width: 70 },
  courseValue: { fontSize: 13, fontWeight: '600', flex: 1, textAlign: 'right' },
  footer: { textAlign: 'center', fontSize: 12, marginTop: 8 },
});