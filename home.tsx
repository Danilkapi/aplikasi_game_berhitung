import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions, Animated as RNAnimated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { ZooColors } from '../../src/constants/colors';
import { AnimatedButton, AnimalCharacter, ProgressBar, FloatingCloud, FloatingButterflies } from '../../src/components';
import { StorageService } from '../../src/services/storage';
import { getLevel, getXPForNextLevel } from '../../src/constants/gameData';
import { getWaktuSalam } from '../../src/utils/formatters';

const { width } = Dimensions.get('window');

const MENU_ITEMS = [
  { title: 'Belajar Angka', emoji: '🔢', route: '/(tabs)/belajar/angka', color: '#00BCD4' },
  { title: 'Belajar Berhitung', emoji: '🧮', route: '/(tabs)/belajar/berhitung', color: '#FF5722' },
  { title: 'Game Penjumlahan', emoji: '➕', route: '/(tabs)/game/penjumlahan', color: '#4CAF50' },
  { title: 'Game Pengurangan', emoji: '➖', route: '/(tabs)/game/pengurangan', color: '#FF9800' },
  { title: 'Game Perkalian', emoji: '✖️', route: '/(tabs)/game/perkalian', color: '#2196F3' },
  { title: 'Game Pembagian', emoji: '➗', route: '/(tabs)/game/pembagian', color: '#9C27B0' },
  { title: 'Hitung Hewan', emoji: '🐾', route: '/(tabs)/interaktif/hitung-hewan', color: '#4CAF50' },
  { title: 'Tebak Angka', emoji: '❓', route: '/(tabs)/interaktif/tebak-angka', color: '#E91E63' },
  { title: 'Puzzle Matematika', emoji: '🧩', route: '/(tabs)/interaktif/puzzle', color: '#FF5722' },
  { title: 'Susun Angka', emoji: '📊', route: '/(tabs)/interaktif/susun-angka', color: '#00BCD4' },
  { title: 'Tantangan', emoji: '⏱️', route: '/(tabs)/tantangan', color: '#F44336' },
  { title: 'Cerita Interaktif', emoji: '📖', route: '/(tabs)/cerita', color: '#9C27B0' },
  { title: 'Kuis Campuran', emoji: '🎯', route: '/(tabs)/kuis-campuran', color: '#FF6D00' },
  { title: 'AI Rekomendasi', emoji: '🤖', route: '/(tabs)/ai-rekomendasi', color: '#607D8B' },
  { title: 'Progress Belajar', emoji: '📈', route: '/(tabs)/progress', color: '#4CAF50' },
  { title: 'Leaderboard', emoji: '🏆', route: '/(tabs)/leaderboard', color: '#FFD600' },
  { title: 'Bantuan', emoji: '❓', route: '/(tabs)/bantuan', color: '#78909C' },
];

export default function HomeScreen() {
  const [childData, setChildData] = useState<any>(null);
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    setGreeting(getWaktuSalam());
    loadChildData();
  }, []);

  const loadChildData = async () => {
    const data = await StorageService.getChildProfile();
    setChildData(data || { nama: 'Adik', level: 1, totalXP: 0, avatar: '🐼' });
  };

  const level = childData ? getLevel(childData.totalXP || 0) : 1;
  const xpForNext = getXPForNextLevel(level);

  return (
    <LinearGradient colors={[ZooColors.biruCerah, ZooColors.putih, ZooColors.hijauCerah]} style={{ flex: 1 }}>
      <FloatingCloud emoji="☁️" startX={-50} duration={10000} size={35} />
      <FloatingButterflies />
      <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.avatar}>{childData?.avatar || '🐼'}</Text>
            <View>
              <Text style={styles.greeting}>{greeting}!</Text>
              <Text style={styles.childName}>{childData?.nama || 'Adik'}</Text>
              <Text style={styles.levelText}>Level {level}</Text>
            </View>
          </View>
          <View style={styles.progressSection}>
            <ProgressBar
              progress={(childData?.totalXP || 0) / (xpForNext || 100) * 100}
              height={10}
              color={ZooColors.kuningCerah}
              backgroundColor={ZooColors.hijauCerah}
              showLabel
              label={`XP: ${childData?.totalXP || 0}`}
            />
          </View>
        </View>

        <View style={styles.quickActions}>
          <Text style={styles.sectionTitle}>Ayo Belajar!</Text>
          <View style={styles.quickGrid}>
            <AnimatedButton
              title="Belajar Angka"
              onPress={() => router.push('/(tabs)/belajar/angka')}
              color={ZooColors.hijauDaun}
              size="small"
              icon="🔢"
              style={{ flex: 1 }}
            />
            <AnimatedButton
              title="Kuis Campuran"
              onPress={() => router.push('/(tabs)/kuis-campuran')}
              color={ZooColors.jingga}
              size="small"
              icon="🎯"
              style={{ flex: 1 }}
            />
          </View>
        </View>

        <View style={styles.menuGrid}>
          {MENU_ITEMS.map((item, i) => (
            <MenuItemCard key={i} {...item} index={i} />
          ))}
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

function MenuItemCard({ title, emoji, route, color, index }: {
  title: string; emoji: string; route: string; color: string; index: number;
}) {
  const scaleAnim = React.useRef(new RNAnimated.Value(1)).current;

  const handlePress = () => {
    RNAnimated.sequence([
      RNAnimated.spring(scaleAnim, { toValue: 0.92, friction: 4, useNativeDriver: true }),
      RNAnimated.spring(scaleAnim, { toValue: 1, friction: 4, useNativeDriver: true }),
    ]).start();
    setTimeout(() => router.push(route), 150);
  };

  return (
    <RNAnimated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <View style={[styles.menuCard, { borderLeftColor: color }]}>
        <Text style={styles.menuIcon}>{emoji}</Text>
        <Text style={styles.menuTitle}>{title}</Text>
        <View style={styles.menuArrow}>
          <Text style={styles.arrowText}>→</Text>
        </View>
      </View>
      <View style={styles.menuButtonOverlay}>
        <AnimatedButton
          title=""
          onPress={handlePress}
          color="transparent"
          size="medium"
          style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 10 }}
        />
      </View>
    </RNAnimated.View>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingBottom: 100 },
  header: {
    backgroundColor: ZooColors.putih,
    margin: 16,
    borderRadius: 24,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  headerContent: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  avatar: { fontSize: 60 },
  greeting: { fontSize: 14, color: ZooColors.abu, fontWeight: '500' },
  childName: { fontSize: 24, fontWeight: 'bold', color: ZooColors.hitam, marginTop: 2 },
  levelText: { fontSize: 14, color: ZooColors.hijauDaun, fontWeight: '600', marginTop: 4 },
  progressSection: { marginTop: 16 },
  quickActions: { paddingHorizontal: 16, marginBottom: 8 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: ZooColors.hitam, marginBottom: 12 },
  quickGrid: { flexDirection: 'row', gap: 12 },
  menuGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 8,
    gap: 8,
  },
  menuCard: {
    backgroundColor: ZooColors.putih,
    borderRadius: 16,
    padding: 14,
    width: (width - 48) / 2,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    position: 'relative',
  },
  menuIcon: { fontSize: 28, marginBottom: 8 },
  menuTitle: { fontSize: 13, fontWeight: '600', color: ZooColors.hitam, flex: 1 },
  menuArrow: { position: 'absolute', bottom: 8, right: 12 },
  arrowText: { fontSize: 18, color: ZooColors.abu },
  menuButtonOverlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 10 },
});
