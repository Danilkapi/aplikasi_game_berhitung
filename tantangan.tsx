import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { ZooColors } from '../../src/constants/colors';
import { AnimatedButton, StarReward, ConfettiEffect } from '../../src/components';
import { generateSoal, calculateBintang } from '../../src/constants/gameData';
import { speakText } from '../../src/services/audio';
import { Soal, Difficulty } from '../../src/types';

const { width } = Dimensions.get('window');
const TOTAL_SOAL = 10;
const TIME_LIMIT = 30;

export default function TantanganScreen() {
  const [soals] = useState<Soal[]>(() =>
    Array.from({ length: TOTAL_SOAL }, () => generateSoal(
      ['penjumlahan', 'pengurangan', 'perkalian', 'pembagian'][Math.floor(Math.random() * 4)] as any,
      'menengah'
    ))
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT);
  const [showConfetti, setShowConfetti] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    startTimer();
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [currentIndex]);

  const startTimer = () => {
    setTimeLeft(TIME_LIMIT);
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current!);
          handleTimeout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleTimeout = () => {
    setSelectedAnswer(-1);
    setIsCorrect(false);
    setTimeout(() => nextSoal(), 1000);
  };

  const nextSoal = () => {
    if (currentIndex < TOTAL_SOAL - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedAnswer(null);
      setIsCorrect(null);
    } else {
      setShowResult(true);
      if (calculateBintang(score, TOTAL_SOAL) >= 2) setShowConfetti(true);
    }
  };

  const handleAnswer = (answer: number) => {
    if (selectedAnswer !== null) return;
    if (timerRef.current) clearInterval(timerRef.current);
    setSelectedAnswer(answer);
    const benar = answer === soals[currentIndex].jawabanBenar;
    setIsCorrect(benar);
    if (benar) setScore(score + 1);
    speakText(benar ? 'Cepat dan tepat!' : 'Waktu habis!', 'id-ID');
    setTimeout(nextSoal, 1200);
  };

  if (showResult) {
    return (
      <LinearGradient colors={[ZooColors.merahCeria, ZooColors.putih]} style={styles.container}>
        <ConfettiEffect visible={showConfetti} />
        <View style={styles.resultCard}>
          <Text style={styles.resultEmoji}>{score >= 8 ? '🏆' : '🔥'}</Text>
          <Text style={styles.resultTitle}>Tantangan Selesai!</Text>
          <Text style={styles.resultScore}>{score}/{TOTAL_SOAL}</Text>
          <StarReward count={calculateBintang(score, TOTAL_SOAL)} size={40} animated />
          <View style={styles.resultButtons}>
            <AnimatedButton title="Coba Lagi" onPress={() => router.replace('/(tabs)/tantangan')} color={ZooColors.hijauDaun} size="medium" icon="🔄" />
            <AnimatedButton title="Home" onPress={() => router.push('/(tabs)/home')} color={ZooColors.jingga} size="medium" icon="🏠" />
          </View>
        </View>
      </LinearGradient>
    );
  }

  const currentSoal = soals[currentIndex];

  return (
    <LinearGradient colors={[ZooColors.merahCeria, ZooColors.putih]} style={styles.container}>
      <View style={styles.header}>
        <AnimatedButton title="←" onPress={() => router.back()} color={ZooColors.cokelatKayu} size="small" />
        <Text style={styles.headerTitle}>Tantangan ⏱️</Text>
        <View style={[styles.timer, timeLeft <= 10 && styles.timerDanger]}>
          <Text style={styles.timerText}>{timeLeft}s</Text>
        </View>
      </View>

      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: `${(currentIndex / TOTAL_SOAL) * 100}%` }]} />
      </View>

      <Text style={styles.soalCounter}>Soal {currentIndex + 1}/{TOTAL_SOAL}</Text>

      <View style={styles.soalContainer}>
        <Text style={styles.soalIcon}>⚡</Text>
        <Text style={styles.soalText}>{currentSoal.pertanyaan}</Text>
      </View>

      <View style={styles.optionsGrid}>
        {currentSoal.pilihan.map((opt, i) => (
          <TouchableOpacity key={i} onPress={() => handleAnswer(opt)} disabled={selectedAnswer !== null}
            style={[styles.optionButton, selectedAnswer === opt && isCorrect === true && styles.optionCorrect, selectedAnswer === opt && isCorrect === false && styles.optionWrong]}>
            <Text style={styles.optionText}>{opt}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, paddingTop: 50 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: ZooColors.hitam },
  timer: { backgroundColor: ZooColors.putih, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, borderWidth: 2, borderColor: ZooColors.hijauDaun },
  timerDanger: { borderColor: ZooColors.merahCeria },
  timerText: { fontSize: 20, fontWeight: 'bold', color: ZooColors.hitam },
  progressBar: { height: 8, backgroundColor: ZooColors.putih, marginHorizontal: 16, borderRadius: 4, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: ZooColors.hijauDaun, borderRadius: 4 },
  soalCounter: { textAlign: 'center', fontSize: 14, color: ZooColors.abu, marginTop: 8 },
  soalContainer: { alignItems: 'center', padding: 24, marginTop: 20 },
  soalIcon: { fontSize: 50 },
  soalText: { fontSize: 36, fontWeight: 'bold', color: ZooColors.hitam, marginTop: 12 },
  optionsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 12, padding: 16 },
  optionButton: { width: (width - 56) / 2, padding: 20, borderRadius: 16, backgroundColor: ZooColors.putih, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 5, borderWidth: 3, borderColor: ZooColors.merahCeria },
  optionCorrect: { backgroundColor: '#C8E6C9', borderColor: ZooColors.hijauDaun },
  optionWrong: { backgroundColor: '#FFCDD2', borderColor: ZooColors.merahCeria },
  optionText: { fontSize: 28, fontWeight: 'bold', color: ZooColors.hitam },
  resultCard: { margin: 20, backgroundColor: ZooColors.putih, borderRadius: 24, padding: 24, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 16, elevation: 8 },
  resultEmoji: { fontSize: 80 },
  resultTitle: { fontSize: 28, fontWeight: 'bold', color: ZooColors.hitam, marginTop: 8 },
  resultScore: { fontSize: 20, color: ZooColors.abu, marginTop: 4 },
  resultButtons: { flexDirection: 'row', gap: 12, marginTop: 20 },
});
