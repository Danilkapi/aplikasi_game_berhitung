import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { ZooColors } from '../../../src/constants/colors';
import { AnimatedButton, AnimalCharacter } from '../../../src/components';
import { speakText } from '../../../src/services/audio';
import { ANIMALS } from '../../../src/constants/animals';

const { width } = Dimensions.get('window');
const TOTAL_ROUND = 8;

export default function TebakAngka() {
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const targetNumber = Math.floor(Math.random() * 20) + 1;
  const animal = ANIMALS[Math.floor(Math.random() * ANIMALS.length)];

  const options = [
    targetNumber,
    targetNumber + Math.floor(Math.random() * 5) + 1,
    Math.max(1, targetNumber - Math.floor(Math.random() * 5) - 1),
    targetNumber + Math.floor(Math.random() * 8) + 2,
  ].sort(() => Math.random() - 0.5).slice(0, 4);

  const handleAnswer = (answer: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(answer);
    const benar = answer === targetNumber;
    setIsCorrect(benar);
    if (benar) {
      setScore(score + 1);
      speakText(`Benar! Angka ${targetNumber}`, 'id-ID');
    } else {
      speakText(`Angka ${targetNumber}`, 'id-ID');
    }
    setTimeout(() => {
      if (round < TOTAL_ROUND - 1) {
        setRound(round + 1);
        setSelectedAnswer(null);
        setIsCorrect(null);
      } else {
        setShowResult(true);
      }
    }, 1500);
  };

  if (showResult) {
    return (
      <LinearGradient colors={[ZooColors.pink, ZooColors.putih]} style={styles.container}>
        <View style={styles.resultCard}>
          <Text style={styles.resultEmoji}>{score >= 7 ? '🏆' : '🎉'}</Text>
          <Text style={styles.resultTitle}>Skor: {score}/{TOTAL_ROUND}</Text>
          <Text style={styles.resultSub}>Kamu jago menebak angka!</Text>
          <View style={styles.resultButtons}>
            <AnimatedButton title="Main Lagi" onPress={() => { setRound(0); setScore(0); setShowResult(false); setSelectedAnswer(null); setIsCorrect(null); }} color={ZooColors.hijauDaun} size="medium" icon="🔄" />
            <AnimatedButton title="Home" onPress={() => router.push('/(tabs)/home')} color={ZooColors.jingga} size="medium" icon="🏠" />
          </View>
        </View>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={[ZooColors.pink, ZooColors.putih]} style={styles.container}>
      <View style={styles.header}>
        <AnimatedButton title="←" onPress={() => router.back()} color={ZooColors.cokelatKayu} size="small" />
        <Text style={styles.headerTitle}>Tebak Angka</Text>
        <Text style={styles.headerScore}>{round + 1}/{TOTAL_ROUND}</Text>
      </View>

      <View style={styles.display}>
        <Text style={styles.questionText}>Angka berapa yang ditunjukkan?</Text>
        <AnimalCharacter emoji={animal.emoji} size={60} />
        <View style={styles.animalCountRow}>
          {Array.from({ length: targetNumber }, (_, i) => (
            <Text key={i} style={styles.countEmoji}>{animal.emoji}</Text>
          ))}
        </View>
        <Text style={styles.hintText}>{targetNumber} ekor {animal.name}</Text>
      </View>

      <View style={styles.optionsGrid}>
        {options.map((opt, i) => (
          <TouchableOpacity key={i} onPress={() => handleAnswer(opt)} disabled={selectedAnswer !== null}
            style={[styles.optionButton, selectedAnswer === opt && isCorrect === true && styles.optionCorrect, selectedAnswer === opt && isCorrect === false && styles.optionWrong]}>
            <Text style={styles.optionText}>{opt}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {isCorrect !== null && (
        <View style={styles.feedback}>
          <Text style={[styles.feedbackText, isCorrect ? { color: ZooColors.hijauDaun } : { color: ZooColors.merahCeria }]}>
            {isCorrect ? '✅ Benar!' : `❌ Jawaban: ${targetNumber}`}
          </Text>
        </View>
      )}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, paddingTop: 50 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: ZooColors.hitam },
  headerScore: { fontSize: 18, fontWeight: 'bold', color: ZooColors.pink },
  display: { alignItems: 'center', padding: 20 },
  questionText: { fontSize: 18, color: ZooColors.cokelatKayu, marginBottom: 16, fontWeight: '600' },
  animalCountRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 4, marginVertical: 16, maxWidth: width - 40 },
  countEmoji: { fontSize: 24 },
  hintText: { fontSize: 16, color: ZooColors.abu, fontWeight: '500' },
  optionsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 12, padding: 16 },
  optionButton: { width: (width - 56) / 2, padding: 20, borderRadius: 16, backgroundColor: ZooColors.putih, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 5, borderWidth: 3, borderColor: '#F8BBD0' },
  optionCorrect: { backgroundColor: '#C8E6C9', borderColor: ZooColors.hijauDaun },
  optionWrong: { backgroundColor: '#FFCDD2', borderColor: ZooColors.merahCeria },
  optionText: { fontSize: 28, fontWeight: 'bold', color: ZooColors.hitam },
  feedback: { alignItems: 'center', padding: 12 },
  feedbackText: { fontSize: 18, fontWeight: 'bold' },
  resultCard: { margin: 20, backgroundColor: ZooColors.putih, borderRadius: 24, padding: 24, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 16, elevation: 8 },
  resultEmoji: { fontSize: 80 },
  resultTitle: { fontSize: 28, fontWeight: 'bold', color: ZooColors.hitam, marginTop: 8 },
  resultSub: { fontSize: 16, color: ZooColors.abu, marginTop: 4 },
  resultButtons: { flexDirection: 'row', gap: 12, marginTop: 20 },
});
