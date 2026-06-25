import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { ZooColors } from '../../src/constants/colors';
import { AnimatedButton, AnimalCharacter, ProgressBar } from '../../src/components';
import { analyzeLearning } from '../../src/utils/adaptiveLearning';
import { StorageService } from '../../src/services/storage';
import { getLevel } from '../../src/constants/gameData';

export default function AIRecomendasiScreen() {
  const [recommendation, setRecommendation] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [childData, setChildData] = useState<any>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const profile = await StorageService.getChildProfile();
      const progress = await StorageService.getLearningProgress();
      setChildData(profile);
      const result = analyzeLearning(progress ? [progress] : []);
      setRecommendation(result);
    } catch {}
    setLoading(false);
  };

  if (loading) {
    return (
      <LinearGradient colors={[ZooColors.biruCerah, ZooColors.putih]} style={styles.container}>
        <View style={styles.loadingContainer}>
          <AnimalCharacter emoji="🤖" size={80} />
          <Text style={styles.loadingText}>AI sedang menganalisis...</Text>
        </View>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={[ZooColors.biruCerah, ZooColors.putih]} style={styles.container}>
      <View style={styles.header}>
        <AnimatedButton title="←" onPress={() => router.back()} color={ZooColors.cokelatKayu} size="small" />
        <Text style={styles.headerTitle}>AI Rekomendasi</Text>
      </View>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.aiCard}>
          <AnimalCharacter emoji="🤖" size={60} />
          <Text style={styles.aiTitle}>Rekomendasi Belajar</Text>
          <Text style={styles.aiSubtitle}>Berdasarkan kemampuan {childData?.nama || 'Adik'}</Text>
        </View>

        {recommendation && (
          <>
            <View style={styles.levelCard}>
              <Text style={styles.levelLabel}>Tingkat Kemampuan</Text>
              <View style={[styles.levelBadge, { backgroundColor: recommendation.level === 'pemula' ? ZooColors.hijauMuda : recommendation.level === 'menengah' ? ZooColors.kuningCerah : ZooColors.merahCeria }]}>
                <Text style={styles.levelText}>
                  {recommendation.level === 'pemula' ? '🌱 Pemula' : recommendation.level === 'menengah' ? '🌿 Menengah' : '🌳 Mahir'}
                </Text>
              </View>
            </View>

            <View style={styles.recommendCard}>
              <Text style={styles.recommendTitle}>Materi Rekomendasi</Text>
              <Text style={styles.recommendMateri}>
                {recommendation.materiRekomendasi === 'angka' ? '🔢' :
                 recommendation.materiRekomendasi === 'penjumlahan' ? '➕' :
                 recommendation.materiRekomendasi === 'pengurangan' ? '➖' :
                 recommendation.materiRekomendasi === 'perkalian' ? '✖️' : '➗'}
                {' '}{recommendation.materiRekomendasi}
              </Text>
              <Text style={styles.recommendReason}>{recommendation.alasan}</Text>
            </View>

            {recommendation.materiSulit.length > 0 && (
              <View style={styles.difficultCard}>
                <Text style={styles.difficultTitle}>Materi yang Perlu Ditingkatkan</Text>
                {recommendation.materiSulit.map((m: any, i: number) => (
                  <Text key={i} style={styles.difficultItem}>
                    {m === 'penjumlahan' ? '➕' : m === 'pengurangan' ? '➖' : m === 'perkalian' ? '✖️' : '➗'} {m}
                  </Text>
                ))}
              </View>
            )}

            <View style={styles.actions}>
              <AnimatedButton
                title={`Belajar ${recommendation.materiRekomendasi}`}
                onPress={() => {
                  const routes: any = {
                    angka: '/(tabs)/belajar/angka',
                    penjumlahan: '/(tabs)/game/penjumlahan',
                    pengurangan: '/(tabs)/game/pengurangan',
                    perkalian: '/(tabs)/game/perkalian',
                    pembagian: '/(tabs)/game/pembagian',
                  };
                  const route = routes[recommendation.materiRekomendasi] || '/(tabs)/belajar/angka';
                  router.push(route);
                }}
                color={ZooColors.hijauDaun}
                size="medium"
                icon="🎯"
              />
              <AnimatedButton title="Refresh" onPress={loadData} color={ZooColors.biruLangit} size="small" icon="🔄" style={{ marginTop: 8 }} />
            </View>
          </>
        )}
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, paddingTop: 50 },
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: ZooColors.hitam },
  scroll: { padding: 16, paddingBottom: 100 },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  loadingText: { fontSize: 18, color: ZooColors.abu, marginTop: 16 },
  aiCard: { backgroundColor: ZooColors.putih, borderRadius: 24, padding: 24, alignItems: 'center', marginBottom: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 12, elevation: 5 },
  aiTitle: { fontSize: 22, fontWeight: 'bold', color: ZooColors.hitam, marginTop: 12 },
  aiSubtitle: { fontSize: 14, color: ZooColors.abu, marginTop: 4 },
  levelCard: { backgroundColor: ZooColors.putih, borderRadius: 20, padding: 20, marginBottom: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  levelLabel: { fontSize: 16, fontWeight: '600', color: ZooColors.hitam },
  levelBadge: { paddingHorizontal: 16, paddingVertical: 6, borderRadius: 20 },
  levelText: { fontSize: 14, fontWeight: 'bold', color: ZooColors.putih },
  recommendCard: { backgroundColor: ZooColors.putih, borderRadius: 20, padding: 20, marginBottom: 16 },
  recommendTitle: { fontSize: 16, fontWeight: '600', color: ZooColors.abu, marginBottom: 8 },
  recommendMateri: { fontSize: 24, fontWeight: 'bold', color: ZooColors.hitam, marginBottom: 8 },
  recommendReason: { fontSize: 14, color: ZooColors.cokelatMuda, lineHeight: 20 },
  difficultCard: { backgroundColor: '#FFF3E0', borderRadius: 20, padding: 20, marginBottom: 16 },
  difficultTitle: { fontSize: 16, fontWeight: '600', color: ZooColors.jingga, marginBottom: 8 },
  difficultItem: { fontSize: 16, color: ZooColors.hitam, marginBottom: 4 },
  actions: { alignItems: 'center', marginTop: 8 },
});
