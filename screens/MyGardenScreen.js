import React, { useState } from 'react';
import {
  View, Text, Image, ScrollView, TouchableOpacity,
  StyleSheet, FlatList, Modal, Dimensions,
} from 'react-native';
import { useApp, getRarity } from '../context/AppContext';
import { PRODUCTS } from '../data/products';
import Navbar from '../components/Navbar';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = (SCREEN_WIDTH - 48) / 2;

// ── Semua tanaman yang ada di katalog (untuk Pokedex tracker) ──
const ALL_PLANTS = [...PRODUCTS];
const TOTAL_PLANTS = ALL_PLANTS.length;

// ── Progress Bar Component ────────────────────────────────────
function StatBar({ label, value, color, icon }) {
  return (
    <View style={styles.statRow}>
      <Text style={styles.statIcon}>{icon}</Text>
      <Text style={styles.statLabel}>{label}</Text>
      <View style={styles.barBg}>
        <View style={[styles.barFill, { width: `${value}%`, backgroundColor: color }]} />
      </View>
      <Text style={styles.statValue}>{value}</Text>
    </View>
  );
}

// ── Plant Detail Modal ────────────────────────────────────────
function PlantDetailModal({ plant, colors, onClose, onWater, onSunbath, onFertilize }) {
  if (!plant) return null;

  const xpForNextLevel = 50;
  const xpProgress     = (plant.xp % xpForNextLevel) / xpForNextLevel * 100;

  return (
    <Modal visible={!!plant} transparent animationType="slide">
      <View style={styles.modalOverlay}>
        <View style={[styles.modalSheet, { backgroundColor: colors.cardBg }]}>

          {/* Header */}
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Text style={[styles.closeBtnText, { color: colors.textMuted }]}>✕</Text>
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            {/* Plant Image */}
            <Image
              source={{ uri: plant.image }}
              style={styles.modalImage}
              resizeMode="cover"
            />

            {/* Rarity & Level Badge */}
            <View style={styles.badgeRow}>
              <View style={[styles.rarityBadge, { backgroundColor: plant.rarity.color + '22', borderColor: plant.rarity.color }]}>
                <Text style={styles.rarityEmoji}>{plant.rarity.emoji}</Text>
                <Text style={[styles.rarityLabel, { color: plant.rarity.color }]}>
                  {plant.rarity.label}
                </Text>
              </View>
              <View style={[styles.levelBadge, { backgroundColor: colors.primary }]}>
                <Text style={styles.levelText}>Lv.{plant.level}</Text>
              </View>
            </View>

            {/* Name */}
            <Text style={[styles.modalName, { color: colors.text }]}>{plant.name}</Text>
            <Text style={[styles.modalCategory, { color: colors.textMuted }]}>{plant.category}</Text>
            <Text style={[styles.modalAcquired, { color: colors.textSecondary }]}>
              🗓️ Acquired: {plant.acquiredDate}
            </Text>

            {/* XP Progress */}
            <View style={[styles.xpBox, { backgroundColor: colors.inputBg }]}>
              <View style={styles.xpHeader}>
                <Text style={[styles.xpLabel, { color: colors.text }]}>⚡ XP Progress</Text>
                <Text style={[styles.xpValue, { color: colors.primary }]}>
                  {plant.xp % 50}/{xpForNextLevel} → Lv.{plant.level + 1}
                </Text>
              </View>
              <View style={styles.barBg}>
                <View style={[styles.barFill, { width: `${xpProgress}%`, backgroundColor: colors.primary }]} />
              </View>
            </View>

            {/* Care Stats */}
            <Text style={[styles.statsTitle, { color: colors.text }]}>🌿 Care Stats</Text>
            <View style={[styles.statsBox, { backgroundColor: colors.inputBg }]}>
              <StatBar label="Water"      value={plant.water}      color="#3498DB" icon="💧" />
              <StatBar label="Sunlight"   value={plant.sunlight}   color="#F39C12" icon="☀️" />
              <StatBar label="Happiness"  value={plant.happiness}  color="#E91E63" icon="💚" />
              <StatBar label="Fertilizer" value={plant.fertilizer} color="#8BC34A" icon="🌱" />
            </View>

            {/* Last Care Times */}
            {(plant.lastWatered || plant.lastSunbathed || plant.lastFertilized) && (
              <View style={[styles.lastCareBox, { backgroundColor: colors.inputBg }]}>
                <Text style={[styles.lastCareTitle, { color: colors.textSecondary }]}>Last Care</Text>
                {plant.lastWatered    && <Text style={[styles.lastCareText, { color: colors.textMuted }]}>💧 Watered at {plant.lastWatered}</Text>}
                {plant.lastSunbathed  && <Text style={[styles.lastCareText, { color: colors.textMuted }]}>☀️ Sunbathed at {plant.lastSunbathed}</Text>}
                {plant.lastFertilized && <Text style={[styles.lastCareText, { color: colors.textMuted }]}>🌱 Fertilized at {plant.lastFertilized}</Text>}
              </View>
            )}

            {/* Care Action Buttons */}
            <Text style={[styles.statsTitle, { color: colors.text }]}>🪴 Care Actions</Text>
            <Text style={[styles.careHint, { color: colors.textMuted }]}>
              Each action gives XP and improves stats!
            </Text>

            <View style={styles.careActions}>
              <TouchableOpacity
                onPress={() => { onWater(plant.gardenId); onClose(); }}
                style={[styles.careBtn, { backgroundColor: '#3498DB' }]}
                activeOpacity={0.8}
              >
                <Text style={styles.careBtnIcon}>💧</Text>
                <Text style={styles.careBtnLabel}>Water</Text>
                <Text style={styles.careBtnXp}>+10 XP</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => { onSunbath(plant.gardenId); onClose(); }}
                style={[styles.careBtn, { backgroundColor: '#F39C12' }]}
                activeOpacity={0.8}
              >
                <Text style={styles.careBtnIcon}>☀️</Text>
                <Text style={styles.careBtnLabel}>Sunbath</Text>
                <Text style={styles.careBtnXp}>+8 XP</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => { onFertilize(plant.gardenId); onClose(); }}
                style={[styles.careBtn, { backgroundColor: '#8BC34A' }]}
                activeOpacity={0.8}
              >
                <Text style={styles.careBtnIcon}>🌱</Text>
                <Text style={styles.careBtnLabel}>Fertilize</Text>
                <Text style={styles.careBtnXp}>+15 XP</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

// ── Garden Plant Card (Pokedex Style) ─────────────────────────
function GardenCard({ plant, colors, onPress }) {
  const healthAvg = Math.round(
    (plant.water + plant.sunlight + plant.happiness + plant.fertilizer) / 4
  );
  const healthColor =
    healthAvg >= 70 ? '#2ECC71' :
    healthAvg >= 40 ? '#F39C12' : '#E63946';

  return (
    <TouchableOpacity
      onPress={() => onPress(plant)}
      style={[styles.gardenCard, { backgroundColor: colors.cardBg, borderColor: plant.rarity.color + '55' }]}
      activeOpacity={0.85}
    >
      {/* Rarity glow border */}
      <View style={[styles.rarityGlow, { backgroundColor: plant.rarity.color + '15' }]} />

      {/* Image */}
      <Image source={{ uri: plant.image }} style={styles.gardenCardImage} resizeMode="cover" />

      {/* Level Badge */}
      <View style={[styles.cardLevelBadge, { backgroundColor: colors.primary }]}>
        <Text style={styles.cardLevelText}>Lv.{plant.level}</Text>
      </View>

      {/* Rarity Stars */}
      <View style={styles.cardStars}>
        {Array.from({ length: plant.rarity.stars }).map((_, i) => (
          <Text key={i} style={[styles.cardStar, { color: plant.rarity.color }]}>★</Text>
        ))}
      </View>

      {/* Info */}
      <View style={styles.gardenCardInfo}>
        <Text style={[styles.gardenCardName, { color: colors.text }]} numberOfLines={2}>
          {plant.name}
        </Text>

        {/* Rarity Badge */}
        <View style={[styles.cardRarityBadge, { backgroundColor: plant.rarity.color + '22' }]}>
          <Text style={[styles.cardRarityText, { color: plant.rarity.color }]}>
            {plant.rarity.emoji} {plant.rarity.label}
          </Text>
        </View>

        {/* Health Bar */}
        <View style={styles.healthRow}>
          <Text style={styles.healthIcon}>❤️</Text>
          <View style={[styles.healthBarBg]}>
            <View style={[styles.healthBarFill, { width: `${healthAvg}%`, backgroundColor: healthColor }]} />
          </View>
          <Text style={[styles.healthValue, { color: healthColor }]}>{healthAvg}</Text>
        </View>

        {/* Tap hint */}
        <Text style={[styles.tapHint, { color: colors.textMuted }]}>tap to care 🌿</Text>
      </View>
    </TouchableOpacity>
  );
}

// ── Pokedex Entry (tanaman belum dimiliki) ────────────────────
function PokedexLocked({ plant, colors, index }) {
  return (
    <View style={[styles.gardenCard, styles.lockedCard, { backgroundColor: colors.cardBg, borderColor: colors.border }]}>
      <View style={styles.lockedImageBox}>
        <Text style={styles.lockedEmoji}>🔒</Text>
        <Text style={[styles.lockedNumber, { color: colors.textMuted }]}>#{index + 1}</Text>
      </View>
      <View style={styles.gardenCardInfo}>
        <Text style={[styles.gardenCardName, { color: colors.textMuted }]} numberOfLines={2}>
          ???
        </Text>
        <Text style={[styles.lockedHint, { color: colors.textMuted }]}>
          Buy to unlock
        </Text>
      </View>
    </View>
  );
}

// ── Main Screen ───────────────────────────────────────────────
export default function MyGardenScreen() {
  const { colors, garden, waterPlant, sunbathPlant, fertilizePlant } = useApp();
  const [selectedPlant, setSelectedPlant] = useState(null);
  const [filterRarity, setFilterRarity] = useState('All');

  const ownedIds       = new Set(garden.map((p) => p.id));
  const collectedCount = ownedIds.size;
  const completion     = Math.round((collectedCount / TOTAL_PLANTS) * 100);
  const highestLevel   = garden.length > 0 ? Math.max(...garden.map((p) => p.level)) : 0;
  const totalXp        = garden.reduce((sum, p) => sum + p.xp, 0);

  const RARITIES = ['All', 'Legendary', 'Epic', 'Rare', 'Uncommon', 'Common'];

  const filteredGarden = filterRarity === 'All'
    ? garden
    : garden.filter((p) => p.rarity.label === filterRarity);

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <Navbar title="MY GARDEN" />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.container}>

        {/* ── Collection Stats Banner ── */}
        <View style={[styles.statsBanner, { backgroundColor: colors.primary }]}>
          <View style={styles.bannerTop}>
            <Text style={styles.bannerTitle}>🌿 My Plant Collection</Text>
            <Text style={styles.bannerCompletion}>{completion}% Complete</Text>
          </View>

          {/* Collection Progress Bar */}
          <View style={styles.completionBarBg}>
            <View style={[styles.completionBarFill, { width: `${completion}%` }]} />
          </View>
          <Text style={styles.completionText}>
            {collectedCount} / {TOTAL_PLANTS} plants discovered
          </Text>

          {/* Mini Stats */}
          <View style={styles.miniStats}>
            <View style={styles.miniStat}>
              <Text style={styles.miniStatValue}>{collectedCount}</Text>
              <Text style={styles.miniStatLabel}>Owned</Text>
            </View>
            <View style={styles.miniStatDivider} />
            <View style={styles.miniStat}>
              <Text style={styles.miniStatValue}>{highestLevel}</Text>
              <Text style={styles.miniStatLabel}>Max Lv.</Text>
            </View>
            <View style={styles.miniStatDivider} />
            <View style={styles.miniStat}>
              <Text style={styles.miniStatValue}>{totalXp}</Text>
              <Text style={styles.miniStatLabel}>Total XP</Text>
            </View>
          </View>
        </View>

        {/* ── Achievement Badge ── */}
        {collectedCount > 0 && (
          <View style={[styles.achievementBox, { backgroundColor: colors.cardBg, borderColor: colors.border }]}>
            <Text style={styles.achievementEmoji}>
              {collectedCount >= 8  ? '🏆' :
               collectedCount >= 5  ? '🥇' :
               collectedCount >= 3  ? '🥈' : '🥉'}
            </Text>
            <View>
              <Text style={[styles.achievementTitle, { color: colors.text }]}>
                {collectedCount >= 8  ? 'Master Botanist'  :
                 collectedCount >= 5  ? 'Plant Collector'  :
                 collectedCount >= 3  ? 'Green Enthusiast' : 'Plant Beginner'}
              </Text>
              <Text style={[styles.achievementSub, { color: colors.textSecondary }]}>
                {collectedCount >= 8  ? 'You collected all plants! 🎉'              :
                 collectedCount >= 5  ? `${8 - collectedCount} more to Master!`      :
                 collectedCount >= 3  ? `${5 - collectedCount} more to Collector!`   :
                                        `${3 - collectedCount} more to Enthusiast!`}
              </Text>
            </View>
          </View>
        )}

        {/* ── Rarity Filter ── */}
        {garden.length > 0 && (
          <>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>🔮 My Plants</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
              {RARITIES.map((r) => (
                <TouchableOpacity
                  key={r}
                  onPress={() => setFilterRarity(r)}
                  style={[
                    styles.filterChip,
                    { borderColor: colors.border, backgroundColor: colors.cardBg },
                    filterRarity === r && { backgroundColor: colors.primary, borderColor: colors.primary },
                  ]}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.filterChipText, { color: filterRarity === r ? '#FFFFFF' : colors.textSecondary }]}>
                    {r}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Plant Grid */}
            <View style={styles.plantGrid}>
              {filteredGarden.map((plant) => (
                <GardenCard
                  key={plant.gardenId}
                  plant={plant}
                  colors={colors}
                  onPress={setSelectedPlant}
                />
              ))}
            </View>
          </>
        )}

        {/* ── Pokedex — Semua Tanaman ── */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>📖 Plant Pokedex</Text>
        <Text style={[styles.sectionSubtitle, { color: colors.textSecondary }]}>
          Buy plants to unlock their entries!
        </Text>

        <View style={styles.plantGrid}>
          {ALL_PLANTS.map((plant, index) => {
            const gardenEntry = garden.find((g) => g.id === plant.id);
            if (gardenEntry) {
              return (
                <GardenCard
                  key={plant.id}
                  plant={gardenEntry}
                  colors={colors}
                  onPress={setSelectedPlant}
                />
              );
            }
            return (
              <PokedexLocked
                key={plant.id}
                plant={plant}
                colors={colors}
                index={index}
              />
            );
          })}
        </View>

        {/* Empty State */}
        {garden.length === 0 && (
          <View style={[styles.emptyState, { backgroundColor: colors.cardBg, borderColor: colors.border }]}>
            <Text style={styles.emptyEmoji}>🪴</Text>
            <Text style={[styles.emptyTitle, { color: colors.text }]}>Your garden is empty!</Text>
            <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
              Purchase plants to start your collection. Each plant unlocks its Pokedex entry!
            </Text>
          </View>
        )}

      </ScrollView>

      {/* Plant Detail Modal */}
      <PlantDetailModal
        plant={selectedPlant}
        colors={colors}
        onClose={() => setSelectedPlant(null)}
        onWater={waterPlant}
        onSunbath={sunbathPlant}
        onFertilize={fertilizePlant}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  container: { paddingBottom: 40, gap: 16 },

  // Stats Banner
  statsBanner: { padding: 20, gap: 10 },
  bannerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  bannerTitle: { color: '#D8F3DC', fontSize: 16, fontWeight: '800' },
  bannerCompletion: { color: '#74C69D', fontSize: 14, fontWeight: '700' },
  completionBarBg: { height: 8, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 4 },
  completionBarFill: { height: 8, backgroundColor: '#74C69D', borderRadius: 4 },
  completionText: { color: '#95D5B2', fontSize: 12 },
  miniStats: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 6 },
  miniStat: { alignItems: 'center', gap: 2 },
  miniStatValue: { color: '#FFFFFF', fontSize: 22, fontWeight: '900' },
  miniStatLabel: { color: '#95D5B2', fontSize: 11 },
  miniStatDivider: { width: 1, backgroundColor: 'rgba(255,255,255,0.2)' },

  // Achievement
  achievementBox: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    marginHorizontal: 16, borderRadius: 16, borderWidth: 1, padding: 16,
  },
  achievementEmoji: { fontSize: 40 },
  achievementTitle: { fontSize: 16, fontWeight: '800' },
  achievementSub: { fontSize: 12, marginTop: 2 },

  sectionTitle: { fontSize: 16, fontWeight: '800', paddingHorizontal: 16, marginTop: 4 },
  sectionSubtitle: { fontSize: 12, paddingHorizontal: 16, marginTop: -10 },

  // Filter
  filterScroll: { paddingLeft: 16, marginBottom: -8 },
  filterChip: {
    paddingHorizontal: 14, paddingVertical: 7,
    borderRadius: 20, borderWidth: 1, marginRight: 8,
  },
  filterChipText: { fontSize: 12, fontWeight: '600' },

  // Plant Grid
  plantGrid: {
    flexDirection: 'row', flexWrap: 'wrap',
    paddingHorizontal: 12, gap: 10,
  },

  // Garden Card
  gardenCard: {
    width: CARD_WIDTH, borderRadius: 16, borderWidth: 1.5,
    overflow: 'hidden', position: 'relative',
  },
  rarityGlow: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  gardenCardImage: { width: '100%', height: CARD_WIDTH * 0.75, backgroundColor: '#C8E6C9' },
  cardLevelBadge: {
    position: 'absolute', top: 8, left: 8,
    paddingHorizontal: 8, paddingVertical: 3, borderRadius: 12,
  },
  cardLevelText: { color: '#FFFFFF', fontSize: 10, fontWeight: '800' },
  cardStars: { position: 'absolute', top: 8, right: 8, flexDirection: 'row' },
  cardStar: { fontSize: 10 },
  gardenCardInfo: { padding: 10, gap: 5 },
  gardenCardName: { fontSize: 12, fontWeight: '700', lineHeight: 16 },
  cardRarityBadge: {
    alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20,
  },
  cardRarityText: { fontSize: 10, fontWeight: '700' },
  healthRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  healthIcon: { fontSize: 10 },
  healthBarBg: { flex: 1, height: 5, backgroundColor: '#E8E8E8', borderRadius: 3 },
  healthBarFill: { height: 5, borderRadius: 3 },
  healthValue: { fontSize: 10, fontWeight: '700', minWidth: 22, textAlign: 'right' },
  tapHint: { fontSize: 9, fontStyle: 'italic', marginTop: 2 },

  // Locked Card
  lockedCard: { opacity: 0.5 },
  lockedImageBox: {
    width: '100%', height: CARD_WIDTH * 0.75,
    backgroundColor: '#E8E8E8', justifyContent: 'center', alignItems: 'center', gap: 4,
  },
  lockedEmoji: { fontSize: 28 },
  lockedNumber: { fontSize: 12, fontWeight: '700' },
  lockedHint: { fontSize: 10, fontStyle: 'italic' },

  // Empty State
  emptyState: {
    marginHorizontal: 16, borderRadius: 20, borderWidth: 1,
    padding: 32, alignItems: 'center', gap: 12,
  },
  emptyEmoji: { fontSize: 56 },
  emptyTitle: { fontSize: 18, fontWeight: '800', textAlign: 'center' },
  emptySubtitle: { fontSize: 13, textAlign: 'center', lineHeight: 20 },

  // Modal
  modalOverlay: {
    flex: 1, backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    borderTopLeftRadius: 28, borderTopRightRadius: 28,
    maxHeight: '90%', paddingBottom: 32,
  },
  modalHeader: { padding: 16, alignItems: 'flex-end' },
  closeBtn: { width: 32, height: 32, justifyContent: 'center', alignItems: 'center' },
  closeBtnText: { fontSize: 18, fontWeight: '700' },
  modalImage: { width: '100%', height: 220, backgroundColor: '#C8E6C9' },
  badgeRow: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', paddingHorizontal: 20, paddingTop: 16,
  },
  rarityBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    paddingHorizontal: 12, paddingVertical: 5,
    borderRadius: 20, borderWidth: 1.5,
  },
  rarityEmoji: { fontSize: 14 },
  rarityLabel: { fontSize: 12, fontWeight: '800' },
  levelBadge: { paddingHorizontal: 14, paddingVertical: 5, borderRadius: 20 },
  levelText: { color: '#FFFFFF', fontSize: 13, fontWeight: '900' },
  modalName: { fontSize: 22, fontWeight: '900', paddingHorizontal: 20, marginTop: 10 },
  modalCategory: { fontSize: 13, paddingHorizontal: 20, marginTop: 2, fontStyle: 'italic' },
  modalAcquired: { fontSize: 12, paddingHorizontal: 20, marginTop: 4, marginBottom: 16 },

  xpBox: { marginHorizontal: 20, borderRadius: 14, padding: 14, gap: 8, marginBottom: 16 },
  xpHeader: { flexDirection: 'row', justifyContent: 'space-between' },
  xpLabel: { fontSize: 13, fontWeight: '700' },
  xpValue: { fontSize: 13, fontWeight: '700' },

  statsTitle: { fontSize: 14, fontWeight: '800', paddingHorizontal: 20, marginBottom: 8 },
  statsBox: { marginHorizontal: 20, borderRadius: 14, padding: 14, gap: 10, marginBottom: 16 },
  statRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  statIcon: { fontSize: 14, width: 22, textAlign: 'center' },
  statLabel: { fontSize: 12, width: 70, color: '#666' },
  barBg: { flex: 1, height: 8, backgroundColor: '#E8E8E8', borderRadius: 4 },
  barFill: { height: 8, borderRadius: 4 },
  statValue: { fontSize: 11, fontWeight: '700', width: 28, textAlign: 'right', color: '#666' },

  lastCareBox: { marginHorizontal: 20, borderRadius: 14, padding: 14, gap: 6, marginBottom: 16 },
  lastCareTitle: { fontSize: 12, fontWeight: '700', marginBottom: 4 },
  lastCareText: { fontSize: 12 },

  careHint: { fontSize: 12, paddingHorizontal: 20, marginTop: -4, marginBottom: 12, fontStyle: 'italic' },

  careActions: { flexDirection: 'row', paddingHorizontal: 20, gap: 10, marginBottom: 20 },
  careBtn: {
    flex: 1, paddingVertical: 14, borderRadius: 16,
    alignItems: 'center', gap: 4,
  },
  careBtnIcon: { fontSize: 24 },
  careBtnLabel: { color: '#FFFFFF', fontSize: 12, fontWeight: '800' },
  careBtnXp: { color: 'rgba(255,255,255,0.8)', fontSize: 10, fontWeight: '600' },
});