import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { ZooColors } from '../../src/constants/colors';
import { AnimatedButton, StarReward, ConfettiEffect, ProgressBar } from '../../src/components';
import { generateMixedSoal, calculateXP, calculateBintang } from '../../src/constants/gameData';
import { speakText } from '../../src/services/audio';
import { StorageService } from '../../src/services/storage';
import { Soal } from '../../src/types';

const { width } = Dimensions.get('window');
const TOTAL_SOAL = 10;

export default function KuisCampuran() {
  const [soals] = useState<Soal[]>(() => generateMixedSoal('pemula', TOTAL_SOAL));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [streak, setStreak] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);

  const currentSoal = soals[currentIndex];

  const getMateriEmoji = () => {
    switch (currentSoal.materi) {
      case 'penjumlahan': return '➕';
      case 'pengurangan': return '➖';
      case 'perkalian': return '✖️';
      case 'pembagian': return '➗';
    }
  };

  const handleAnswer = (answer: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(answer);
    const benar = answer === currentSoal.jawabanBenar;
    setIsCorrect(benar);
    if (benar) {
      setStreak(streak + 1);
      setScore(score + 1);
    } else {
      setStreak(0);
      setWrong(wrong + 1);
    }
    speakText(benar ? 'Luar biasa!' : `Jawaban: ${currentSoal.jawabanBenar}`, 'id-ID');
    setTimeout(() => {
      if (currentIndex < TOTAL_SOAL - 1) {
        setCurrentIndex(currentIndex + 1);
        setSelectedAnswer(null);
        setIsCorrect(null);
      } else {
        setShowResult(true);
        const finalScore = score + (benar ? 1 : 0);
        if (calculateBintang(finalScore, TOTAL_SOAL) >= 2) setShowConfetti(true);
        saveResult(finalScore);
      }
    }, 1500);
  };

  const saveResult = async (finalScore: number) => {
    try {
      const profile = await StorageService.getChildProfile();
      if (profile) {
        const xp = calculateXP(finalScore > TOTAL_SOAL / 2, streak, 'menengah');
        const bintang = calculateBintang(finalScore, TOTAL_SOAL);
        await StorageService.saveChildProfile({ ...profile, totalXP: (profile.totalXP || 0) + xp, totalBintang: (profile.totalBintang || 0) + bintang });
      }
    } catch {}
  };

  if (showResult) {
    return (
      <LinearGradient colors={[ZooColors.hijauCerah, ZooColors.putih]} style={styles.container}>
        <ConfettiEffect visible={showConfetti} />
        <View style={styles.resultCard}>
          <Text style={styles.resultEmoji}>{score >= 8 ? '🏆' : '🎉'}</Text>
          <Text style={styles.resultTitle}>{score >= 8 ? 'Luar Biasa!' : 'Kuis Selesai!'}</Text>
          <Text style={styles.resultScore}>{score}/{TOTAL_SOAL}</Text>
          <StarReward count={calculateBintang(score, TOTAL_SOAL)} size={40} animated />
          <View style={styles.resultButtons}>
            <AnimatedButton title="Ulangi" onPress={() => router.replace('/(tabs)/kuis-campuran')} color={ZooColors.hijauDaun} size="medium" icon="🔄" />
            <AnimatedButton title="Home" onPress={() => router.push('/(tabs)/home')} color={ZooColors.jingga} size="medium" icon="🏠" />
          </View>
        </View>
      </LinearGradient>
    );
  }

  if (!currentSoal) return null;

  return (
    <LinearGradient colors={[ZooColors.jingga, ZooColors.putih, ZooColors.hijauCerah]} style={styles.container}>
      <View style={styles.header}>
        <AnimatedButton title="←" onPress={() => router.back()} color={ZooColors.cokelatKayu} size="small" />
        <Text style={styles.headerTitle}>Kuis Campuran</Text>
        <Text style={styles.headerScore}>{currentIndex + 1}/{TOTAL_SOAL}</Text>
      </View>
      <ProgressBar progress={(currentIndex / TOTAL_SOAL) * 100} height={8} color={ZooColors.jingga} backgroundColor={ZooColors.kuningLembut} />
      <View style={styles.materiBadge}>
        <Text style={styles.materiBadgeText}>{getMateriEmoji()} {currentSoal.materi}</Text>
      </View>
      <View style={styles.soalContainer}>
        <Text style={styles.soalText}>{currentSoal.pertanyaan}</Text>
        <Text style={styles.ilustrasi}>{currentSoal.ilustrasi}</Text>
      </View>
      <View style={styles.optionsGrid}>
        {currentSoal.pilihan.map((opt, i) => (
          <TouchableOpacity key={i} onPress={() => handleAnswer(opt)} disabled={selectedAnswer !== null}
            style={[styles.optionButton, selectedAnswer === opt && isCorrect === true && styles.optionCorrect, selectedAnswer === opt && isCorrect === false && styles.optionWrong]}>
            <Text style={styles.optionText}>{opt}</Text>
          </TouchableOpacity>
        ))}
      </View>
      {isCorrect !== null && (
        <View style={styles.feedback}>
          <Text style={[styles.feedbackText, isCorrect ? { color: ZooColors.hijauDaun } : { color: ZooColors.merahCeria }]}>{isCorrect ? '✅ Benar!' : '❌ Coba lagi!'}</Text>
        </View>
      )}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, paddingTop: 50 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: ZooColors.hitam },
  headerScore: { fontSize: 18, fontWeight: 'bold', color: ZooColors.jingga },
  materiBadge: { alignItems: 'center', marginTop: 8 },
  materiBadgeText: { fontSize: 16, fontWeight: '600', color: ZooColors.putih, backgroundColor: ZooColors.jingga, paddingHorizontal: 16, paddingVertical: 4, borderRadius: 12 },
  soalContainer: { alignItems: 'center', padding: 24, marginTop: 12 },
  soalText: { fontSize: 32, fontWeight: 'bold', color: ZooColors.hitam },
  ilustrasi: { fontSize: 24, marginTop: 8 },
  optionsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 12, padding: 16 },
  optionButton: { width: (width - 56) / 2, padding: 20, borderRadius: 16, backgroundColor: ZooColors.putih, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 5, borderWidth: 3, borderColor: ZooColors.kuningCerah },
  optionCorrect: { backgroundColor: '#C8E6C9', borderColor: ZooColors.hijauDaun },
  optionWrong: { backgroundColor: '#FFCDD2', borderColor: ZooColors.merahCeria },
  optionText: { fontSize: 28, fontWeight: 'bold', color: ZooColors.hitam },
  feedback: { alignItems: 'center', padding: 12 },
  feedbackText: { fontSize: 18, fontWeight: 'bold' },
  resultCard: { margin: 20, backgroundColor: ZooColors.putih, borderRadius: 24, padding: 24, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 16, elevation: 8 },
  resultEmoji: { fontSize: 80 },
  resultTitle: { fontSize: 28, fontWeight: 'bold', color: ZooColors.hitam, marginTop: 8 },
  resultScore: { fontSize: 20, color: ZooColors.abu, marginTop: 4 },
  resultButtons: { flexDirection: 'row', gap: 12, marginTop: 20 },
});
