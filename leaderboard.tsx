import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { ZooColors } from '../../src/constants/colors';
import { AnimatedButton, AnimalCharacter } from '../../src/components';
import { StorageService } from '../../src/services/storage';

const { width } = Dimensions.get('window');

const MOCK_LEADERBOARD = [
  { nama: 'Adik', avatar: '🐼', level: 5, totalXP: 1200, skorTertinggi: 95 },
  { nama: 'Budi', avatar: '🦁', level: 4, totalXP: 950, skorTertinggi: 90 },
  { nama: 'Siti', avatar: '🐰', level: 3, totalXP: 700, skorTertinggi: 88 },
  { nama: 'Rudi', avatar: '🐒', level: 3, totalXP: 650, skorTertinggi: 85 },
  { nama: 'Dewi', avatar: '🦋', level: 2, totalXP: 400, skorTertinggi: 80 },
  { nama: 'Aji', avatar: '🐘', level: 2, totalXP: 350, skorTertinggi: 78 },
  { nama: 'Bayu', avatar: '🦓', level: 1, totalXP: 200, skorTertinggi: 72 },
  { nama: 'Citra', avatar: '🦒', level: 1, totalXP: 150, skorTertinggi: 65 },
];

export default function LeaderboardScreen() {
  const [leaderboard, setLeaderboard] = useState(MOCK_LEADERBOARD);

  const getMedal = (rank: number) => {
    if (rank === 0) return '🥇';
    if (rank === 1) return '🥈';
    if (rank === 2) return '🥉';
    return `#${rank + 1}`;
  };

  return (
    <LinearGradient colors={[ZooColors.kuningLembut, ZooColors.putih]} style={styles.container}>
      <View style={styles.header}>
        <AnimatedButton title="←" onPress={() => router.back()} color={ZooColors.cokelatKayu} size="small" />
        <Text style={styles.headerTitle}>Leaderboard</Text>
      </View>

      <View style={styles.podium}>
        {leaderboard.slice(0, 3).map((entry, i) => (
          <View key={i} style={[styles.podiumItem, i === 0 && styles.podiumFirst]}>
            <Text style={[styles.podiumMedal, i === 0 && { fontSize: 40 }]}>
              {i === 0 ? '🥇' : i === 1 ? '🥈' : '🥉'}
            </Text>
            <Text style={styles.podiumAvatar}>{entry.avatar}</Text>
            <Text style={styles.podiumName}>{entry.nama}</Text>
            <Text style={styles.podiumScore}>{entry.totalXP} XP</Text>
          </View>
        ))}
      </View>

      <ScrollView style={styles.listContainer} contentContainerStyle={styles.listContent}>
        {leaderboard.slice(0, 20).map((entry, i) => (
          <View key={i} style={[styles.listItem, i === 0 && styles.listItemActive]}>
            <Text style={styles.rankText}>{getMedal(i)}</Text>
            <Text style={styles.listAvatar}>{entry.avatar}</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.listName}>{entry.nama}</Text>
              <Text style={styles.listLevel}>Level {entry.level}</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.listXP}>{entry.totalXP} XP</Text>
              <Text style={styles.listScore}>Tertinggi: {entry.skorTertinggi}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, paddingTop: 50 },
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: ZooColors.hitam },
  podium: { flexDirection: 'row', justifyContent: 'center', alignItems: 'flex-end', gap: 12, padding: 16, marginBottom: 8 },
  podiumItem: { alignItems: 'center', backgroundColor: ZooColors.putih, borderRadius: 20, padding: 16, width: width / 3 - 20, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 5 },
  podiumFirst: { paddingTop: 24, backgroundColor: '#FFF8E1', borderWidth: 2, borderColor: ZooColors.kuningCerah },
  podiumMedal: { fontSize: 32, marginBottom: 8 },
  podiumAvatar: { fontSize: 36 },
  podiumName: { fontSize: 14, fontWeight: 'bold', color: ZooColors.hitam, marginTop: 4 },
  podiumScore: { fontSize: 12, color: ZooColors.abu, marginTop: 2 },
  listContainer: { flex: 1, paddingHorizontal: 16 },
  listContent: { paddingBottom: 100 },
  listItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: ZooColors.putih, borderRadius: 16, padding: 14, marginBottom: 8, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 4, elevation: 2 },
  listItemActive: { borderWidth: 2, borderColor: ZooColors.kuningCerah, backgroundColor: '#FFF8E1' },
  rankText: { fontSize: 20, width: 40 },
  listAvatar: { fontSize: 28, marginRight: 12 },
  listName: { fontSize: 16, fontWeight: 'bold', color: ZooColors.hitam },
  listLevel: { fontSize: 12, color: ZooColors.abu, marginTop: 2 },
  listXP: { fontSize: 14, fontWeight: 'bold', color: ZooColors.hijauDaun },
  listScore: { fontSize: 11, color: ZooColors.abu, marginTop: 2 },
});
