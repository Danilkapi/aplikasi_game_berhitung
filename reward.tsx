import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { ZooColors } from '../../src/constants/colors';
import { AnimatedButton, AnimalCharacter, StarReward } from '../../src/components';
import { StorageService } from '../../src/services/storage';
import { getLevel } from '../../src/constants/gameData';

const { width } = Dimensions.get('window');

const REWARDS_LIST = [
  { id: 'bintang5', name: 'Pengumpul Bintang', emoji: '⭐', desc: 'Kumpulkan 5 bintang', requirement: { type: 'bintang', count: 5 }, unlocked: false },
  { id: 'bintang20', name: 'Master Bintang', emoji: '🌟', desc: 'Kumpulkan 20 bintang', requirement: { type: 'bintang', count: 20 }, unlocked: false },
  { id: 'level3', name: 'Petualang', emoji: '🌱', desc: 'Capai level 3', requirement: { type: 'level', count: 3 }, unlocked: false },
  { id: 'level5', name: 'Penjelajah', emoji: '🌿', desc: 'Capai level 5', requirement: { type: 'level', count: 5 }, unlocked: false },
  { id: 'level10', name: 'Master Matematika', emoji: '🌳', desc: 'Capai level 10', requirement: { type: 'level', count: 10 }, unlocked: false },
  { id: 'xp500', name: 'Kolektor XP', emoji: '✨', desc: 'Kumpulkan 500 XP', requirement: { type: 'xp', count: 500 }, unlocked: false },
  { id: 'xp1000', name: 'Super Kolektor', emoji: '💫', desc: 'Kumpulkan 1000 XP', requirement: { type: 'xp', count: 1000 }, unlocked: false },
  { id: 'hewanSinga', name: 'Teman Singa', emoji: '🦁', desc: 'Selesaikan 10 soal penjumlahan', unlocked: false },
  { id: 'hewanGajah', name: 'Teman Gajah', emoji: '🐘', desc: 'Selesaikan 10 soal pengurangan', unlocked: false },
  { id: 'hewanJerapah', name: 'Teman Jerapah', emoji: '🦒', desc: 'Selesaikan 10 soal perkalian', unlocked: false },
  { id: 'hewanZebra', name: 'Teman Zebra', emoji: '🦓', desc: 'Selesaikan 10 soal pembagian', unlocked: false },
  { id: 'medaliEmas', name: 'Medali Emas', emoji: '🥇', desc: 'Dapat nilai sempurna', unlocked: false },
  { id: 'piala', name: 'Piala Juara', emoji: '🏆', desc: 'Menangkan tantangan', unlocked: false },
  { id: 'sertifikat', name: 'Sertifikat', emoji: '📜', desc: 'Selesaikan semua materi', unlocked: false },
];

export default function RewardScreen() {
  const [childData, setChildData] = useState<any>(null);
  const [rewards, setRewards] = useState(REWARDS_LIST);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const profile = await StorageService.getChildProfile();
    setChildData(profile);
    if (profile) {
      const level = getLevel(profile.totalXP || 0);
      setRewards(prev => prev.map(r => {
        if (r.requirement) {
          const { type, count } = r.requirement as any;
          if (type === 'bintang' && (profile.totalBintang || 0) >= count) return { ...r, unlocked: true };
          if (type === 'level' && level >= count) return { ...r, unlocked: true };
          if (type === 'xp' && (profile.totalXP || 0) >= count) return { ...r, unlocked: true };
        }
        return r;
      }));
    }
  };

  const unlockedCount = rewards.filter(r => r.unlocked).length;

  return (
    <LinearGradient colors={[ZooColors.kuningLembut, ZooColors.putih, ZooColors.hijauCerah]} style={styles.container}>
      <View style={styles.header}>
        <AnimatedButton title="←" onPress={() => router.back()} color={ZooColors.cokelatKayu} size="small" />
        <Text style={styles.headerTitle}>Reward</Text>
      </View>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.statsCard}>
          <Text style={styles.statsEmoji}>🏆</Text>
          <Text style={styles.statsTitle}>Koleksi Reward</Text>
          <Text style={styles.statsCount}>{unlockedCount}/{rewards.length} Terkunci</Text>
          <StarReward count={Math.min(childData?.totalBintang || 0, 3)} size={30} />
          <Text style={styles.statsBintang}>{childData?.totalBintang || 0} Bintang</Text>
        </View>

        <Text style={styles.sectionTitle}>Semua Reward</Text>
        <View style={styles.rewardGrid}>
          {rewards.map((reward, i) => (
            <View key={i} style={[styles.rewardCard, reward.unlocked && styles.rewardCardUnlocked]}>
              <Text style={[styles.rewardEmoji, !reward.unlocked && styles.rewardLocked]}>
                {reward.unlocked ? reward.emoji : '🔒'}
              </Text>
              <Text style={[styles.rewardName, !reward.unlocked && { color: ZooColors.abu }]}>
                {reward.name}
              </Text>
              <Text style={styles.rewardDesc}>{reward.desc}</Text>
              {reward.unlocked && <Text style={styles.rewardBadge}>✅</Text>}
            </View>
          ))}
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, paddingTop: 50 },
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: ZooColors.hitam },
  scroll: { padding: 16, paddingBottom: 100 },
  statsCard: { backgroundColor: ZooColors.putih, borderRadius: 24, padding: 24, alignItems: 'center', marginBottom: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 12, elevation: 5 },
  statsEmoji: { fontSize: 50 },
  statsTitle: { fontSize: 22, fontWeight: 'bold', color: ZooColors.hitam, marginTop: 8 },
  statsCount: { fontSize: 14, color: ZooColors.abu, marginTop: 4 },
  statsBintang: { fontSize: 16, color: ZooColors.kuningCerah, fontWeight: 'bold', marginTop: 8 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: ZooColors.hitam, marginBottom: 12, marginTop: 8 },
  rewardGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  rewardCard: { width: (width - 48) / 2, backgroundColor: ZooColors.putih, borderRadius: 16, padding: 16, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 6, elevation: 3, opacity: 0.7 },
  rewardCardUnlocked: { opacity: 1, borderWidth: 2, borderColor: ZooColors.kuningCerah },
  rewardEmoji: { fontSize: 36, marginBottom: 8 },
  rewardLocked: { opacity: 0.4 },
  rewardName: { fontSize: 14, fontWeight: 'bold', color: ZooColors.hitam, textAlign: 'center' },
  rewardDesc: { fontSize: 11, color: ZooColors.abu, textAlign: 'center', marginTop: 4 },
  rewardBadge: { position: 'absolute', top: 8, right: 8, fontSize: 16 },
});
