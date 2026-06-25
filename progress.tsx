import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { ZooColors } from '../../src/constants/colors';
import { AnimatedButton, ProgressBar, AnimalCharacter } from '../../src/components';
import { StorageService } from '../../src/services/storage';
import { getLevel } from '../../src/constants/gameData';

const { width } = Dimensions.get('window');

export default function ProgressScreen() {
  const [childData, setChildData] = useState<any>(null);
  const [gameHistory, setGameHistory] = useState<any[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const profile = await StorageService.getChildProfile();
    const history = await StorageService.getGameHistory();
    setChildData(profile);
    setGameHistory(history || []);
  };

  const totalGames = gameHistory.length;
  const totalCorrect = gameHistory.filter((g: any) => g.benar).length;
  const accuracy = totalGames > 0 ? Math.round((totalCorrect / totalGames) * 100) : 0;
  const level = childData ? getLevel(childData.totalXP || 0) : 1;

  const materiStats: Record<string, { total: number; benar: number }> = {};
  gameHistory.forEach((g: any) => {
    if (!materiStats[g.materi]) materiStats[g.materi] = { total: 0, benar: 0 };
    materiStats[g.materi].total += 1;
    if (g.benar) materiStats[g.materi].benar += 1;
  });

  return (
    <LinearGradient colors={[ZooColors.biruCerah, ZooColors.putih]} style={styles.container}>
      <View style={styles.header}>
        <AnimatedButton title="←" onPress={() => router.back()} color={ZooColors.cokelatKayu} size="small" />
        <Text style={styles.headerTitle}>Progress Belajar</Text>
      </View>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.statsGrid}>
          <StatCard emoji="📊" value={`${totalGames}`} label="Total Game" color={ZooColors.hijauDaun} />
          <StatCard emoji="✅" value={`${accuracy}%`} label="Akurasi" color={ZooColors.biruLangit} />
          <StatCard emoji="🔥" value={`${gameHistory.filter((g: any) => g.streak >= 3).length}`} label="Streak" color={ZooColors.jingga} />
          <StatCard emoji="⭐" value={`${childData?.totalBintang || 0}`} label="Bintang" color={ZooColors.kuningCerah} />
        </View>

        <View style={styles.levelCard}>
          <Text style={styles.sectionTitle}>Level {level}</Text>
          <ProgressBar
            progress={(childData?.totalXP || 0) % 100}
            height={14}
            color={ZooColors.kuningCerah}
            backgroundColor={ZooColors.hijauCerah}
            showLabel
            label={`XP: ${childData?.totalXP || 0}`}
          />
        </View>

        <View style={styles.materiCard}>
          <Text style={styles.sectionTitle}>Statistik per Materi</Text>
          {Object.entries(materiStats).map(([materi, stats]) => (
            <View key={materi} style={styles.materiRow}>
              <Text style={styles.materiName}>
                {materi === 'penjumlahan' ? '➕' : materi === 'pengurangan' ? '➖' : materi === 'perkalian' ? '✖️' : '➗'} {materi}
              </Text>
              <ProgressBar
                progress={stats.total > 0 ? (stats.benar / stats.total) * 100 : 0}
                height={10}
                color={ZooColors.hijauMuda}
                backgroundColor={ZooColors.hijauCerah}
              />
              <Text style={styles.materiScore}>{stats.benar}/{stats.total}</Text>
            </View>
          ))}
          {Object.keys(materiStats).length === 0 && (
            <Text style={styles.emptyText}>Belum ada data. Ayo main game dulu!</Text>
          )}
        </View>

        <View style={styles.historyCard}>
          <Text style={styles.sectionTitle}>Riwayat Latihan</Text>
          {gameHistory.slice(0, 10).map((g: any, i: number) => (
            <View key={i} style={styles.historyItem}>
              <Text style={styles.historyIcon}>{g.benar ? '✅' : '❌'}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.historyMateri}>{g.materi}</Text>
                <Text style={styles.historyDate}>{g.timestamp ? new Date(g.timestamp).toLocaleDateString('id-ID') : '-'}</Text>
              </View>
              <Text style={styles.historyScore}>+{g.xp || 0} XP</Text>
            </View>
          ))}
          {gameHistory.length === 0 && (
            <Text style={styles.emptyText}>Belum ada riwayat</Text>
          )}
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

function StatCard({ emoji, value, label, color }: { emoji: string; value: string; label: string; color: string }) {
  return (
    <View style={[styles.statCard, { borderTopColor: color }]}>
      <Text style={styles.statEmoji}>{emoji}</Text>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, paddingTop: 50 },
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: ZooColors.hitam },
  scroll: { padding: 16, paddingBottom: 100 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  statCard: { width: (width - 48) / 2, backgroundColor: ZooColors.putih, borderRadius: 16, padding: 16, alignItems: 'center', borderTopWidth: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 6, elevation: 3 },
  statEmoji: { fontSize: 28 },
  statValue: { fontSize: 24, fontWeight: 'bold', color: ZooColors.hitam, marginTop: 4 },
  statLabel: { fontSize: 13, color: ZooColors.abu, marginTop: 2 },
  levelCard: { backgroundColor: ZooColors.putih, borderRadius: 20, padding: 20, marginBottom: 16 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: ZooColors.hitam, marginBottom: 12 },
  materiCard: { backgroundColor: ZooColors.putih, borderRadius: 20, padding: 20, marginBottom: 16 },
  materiRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  materiName: { fontSize: 14, fontWeight: '600', color: ZooColors.hitam, minWidth: 100 },
  materiScore: { fontSize: 13, color: ZooColors.abu, minWidth: 40, textAlign: 'right' },
  historyCard: { backgroundColor: ZooColors.putih, borderRadius: 20, padding: 20, marginBottom: 16 },
  historyItem: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: ZooColors.abuMuda },
  historyIcon: { fontSize: 20 },
  historyMateri: { fontSize: 14, fontWeight: '600', color: ZooColors.hitam },
  historyDate: { fontSize: 12, color: ZooColors.abu, marginTop: 2 },
  historyScore: { fontSize: 14, fontWeight: 'bold', color: ZooColors.hijauDaun },
  emptyText: { fontSize: 14, color: ZooColors.abu, textAlign: 'center', padding: 20 },
});
