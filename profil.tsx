import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { ZooColors } from '../../src/constants/colors';
import { AnimatedButton, ProgressBar } from '../../src/components';
import { StorageService } from '../../src/services/storage';
import { getLevel, getXPForNextLevel, AVATARS } from '../../src/constants/gameData';
import { getAnakProfile } from '../../src/services/firebase';

export default function ProfileScreen() {
  const [childData, setChildData] = useState<any>(null);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    const local = await StorageService.getChildProfile();
    if (local?.id) {
      const fbData = await getAnakProfile(local.id);
      setChildData(fbData || local);
    } else {
      setChildData(local || { nama: 'Adik', umur: 4, avatar: '🐼', level: 1, totalXP: 0, totalBintang: 0 });
    }
  };

  const level = childData ? getLevel(childData.totalXP || 0) : 1;
  const xp = childData?.totalXP || 0;
  const nextXP = getXPForNextLevel(level);
  const progress = nextXP > 0 ? (xp / nextXP) * 100 : 0;

  return (
    <LinearGradient colors={[ZooColors.biruCerah, ZooColors.putih, ZooColors.hijauCerah]} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.avatarSection}>
          <Text style={styles.avatar}>{childData?.avatar || '🐼'}</Text>
          <Text style={styles.childName}>{childData?.nama || 'Adik'}</Text>
          <Text style={styles.age}>{childData?.umur || 4} tahun</Text>
        </View>

        <View style={styles.statsCard}>
          <View style={styles.statRow}>
            <StatItem emoji="⭐" value={`Level ${level}`} label="Level" />
            <StatItem emoji="✨" value={`${xp} XP`} label="Total XP" />
            <StatItem emoji="🌟" value={`${childData?.totalBintang || 0}`} label="Bintang" />
          </View>
          <View style={styles.xpProgress}>
            <Text style={styles.xpLabel}>Progress ke Level {level + 1}</Text>
            <ProgressBar progress={progress} height={12} color={ZooColors.kuningCerah} backgroundColor={ZooColors.hijauCerah} showLabel />
          </View>
        </View>

        <View style={styles.avatarPicker}>
          <Text style={styles.sectionTitle}>Ganti Avatar</Text>
          <View style={styles.avatarRow}>
            {AVATARS.map((a) => (
              <TouchableOpacity key={a} onPress={() => {}} style={[styles.avatarItem, childData?.avatar === a && styles.avatarSelected]}>
                <Text style={styles.avatarEmoji}>{a}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.achievements}>
          <Text style={styles.sectionTitle}>Pencapaian</Text>
          <View style={styles.achievementGrid}>
            <AchievementCard emoji="🏅" title="Rajin Belajar" desc="Selesaikan 10 soal" unlocked={xp > 0} />
            <AchievementCard emoji="⭐" title="Bintang 1" desc="Kumpulkan 5 bintang" unlocked={(childData?.totalBintang || 0) >= 5} />
            <AchievementCard emoji="🦁" title="Kolektor Hewan" desc="Buka 3 hewan" unlocked={level >= 2} />
            <AchievementCard emoji="🚀" title="Level 5" desc="Capai level 5" unlocked={level >= 5} />
          </View>
        </View>

        <AnimatedButton
          title="Kembali ke Home"
          onPress={() => router.push('/(tabs)/home')}
          color={ZooColors.hijauDaun}
          size="medium"
          style={{ marginTop: 16 }}
        />
      </ScrollView>
    </LinearGradient>
  );
}

function StatItem({ emoji, value, label }: { emoji: string; value: string; label: string }) {
  return (
    <View style={styles.statItem}>
      <Text style={styles.statEmoji}>{emoji}</Text>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function AchievementCard({ emoji, title, desc, unlocked }: { emoji: string; title: string; desc: string; unlocked: boolean }) {
  return (
    <View style={[styles.achievementCard, !unlocked && styles.achievementLocked]}>
      <Text style={styles.achievementEmoji}>{unlocked ? emoji : '🔒'}</Text>
      <Text style={[styles.achievementTitle, !unlocked && { color: ZooColors.abu }]}>{title}</Text>
      <Text style={styles.achievementDesc}>{desc}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: { padding: 16, paddingBottom: 100 },
  avatarSection: { alignItems: 'center', marginVertical: 20 },
  avatar: { fontSize: 100 },
  childName: { fontSize: 28, fontWeight: 'bold', color: ZooColors.hitam, marginTop: 8 },
  age: { fontSize: 16, color: ZooColors.cokelatMuda, marginTop: 4 },
  statsCard: { backgroundColor: ZooColors.putih, borderRadius: 20, padding: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 12, elevation: 5, marginBottom: 16 },
  statRow: { flexDirection: 'row', justifyContent: 'space-around' },
  statItem: { alignItems: 'center' },
  statEmoji: { fontSize: 32 },
  statValue: { fontSize: 20, fontWeight: 'bold', color: ZooColors.hitam, marginTop: 4 },
  statLabel: { fontSize: 12, color: ZooColors.abu, marginTop: 2 },
  xpProgress: { marginTop: 16 },
  xpLabel: { fontSize: 12, color: ZooColors.abu, marginBottom: 6 },
  avatarPicker: { backgroundColor: ZooColors.putih, borderRadius: 20, padding: 16, marginBottom: 16 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: ZooColors.hitam, marginBottom: 12 },
  avatarRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center' },
  avatarItem: { padding: 8, borderRadius: 12, borderWidth: 2, borderColor: 'transparent' },
  avatarSelected: { borderColor: ZooColors.kuningCerah, backgroundColor: ZooColors.kuningLembut },
  avatarEmoji: { fontSize: 28 },
  achievements: { marginBottom: 16 },
  achievementGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  achievementCard: { backgroundColor: ZooColors.putih, borderRadius: 16, padding: 14, width: '47%', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 6, elevation: 3 },
  achievementLocked: { opacity: 0.6 },
  achievementEmoji: { fontSize: 28, marginBottom: 4 },
  achievementTitle: { fontSize: 14, fontWeight: 'bold', color: ZooColors.hitam },
  achievementDesc: { fontSize: 11, color: ZooColors.abu, marginTop: 2 },
});
