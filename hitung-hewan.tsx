import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { ZooColors } from '../../../src/constants/colors';
import { AnimatedButton, AnimalCharacter } from '../../../src/components';
import { speakText } from '../../../src/services/audio';
import { ANIMALS, getRandomAnimals } from '../../../src/constants/animals';

const { width } = Dimensions.get('window');
const TOTAL_ROUND = 8;

export default function HitungHewan() {
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [animals, setAnimals] = useState(getRandomAnimals(3));
  const [animalCount, setAnimalCount] = useState(1);

  useEffect(() => {
    generateRound();
  }, [round]);

  const generateRound = () => {
    const count = Math.floor(Math.random() * 8) + 2;
    setAnimalCount(count);
    setSelectedAnswer(null);
    setIsCorrect(null);
  };

  const options = [
    animalCount,
    animalCount + Math.floor(Math.random() * 3) + 1,
    Math.max(1, animalCount - Math.floor(Math.random() * 3) - 1),
    animalCount + Math.floor(Math.random() * 5) + 2,
  ].sort(() => Math.random() - 0.5);

  const handleAnswer = (answer: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(answer);
    const benar = answer === animalCount;
    setIsCorrect(benar);
    if (benar) {
      setScore(score + 1);
      speakText(`Benar! Ada ${animalCount} hewan!`, 'id-ID');
    } else {
      speakText(`Ada ${animalCount} hewan`, 'id-ID');
    }
    setTimeout(() => {
      if (round < TOTAL_ROUND - 1) {
        setRound(round + 1);
      } else {
        setShowResult(true);
      }
    }, 1500);
  };

  if (showResult) {
    return (
      <LinearGradient colors={[ZooColors.hijauCerah, ZooColors.putih]} style={styles.container}>
        <View style={styles.resultCard}>
          <Text style={styles.resultEmoji}>{score >= 7 ? '🏆' : '🎉'}</Text>
          <Text style={styles.resultTitle}>Skor: {score}/{TOTAL_ROUND}</Text>
          <Text style={styles.resultSub}>Kamu hebat menghitung hewan!</Text>
          <View style={styles.resultButtons}>
            <AnimatedButton title="Main Lagi" onPress={() => { setRound(0); setScore(0); setShowResult(false); }} color={ZooColors.hijauDaun} size="medium" icon="🔄" />
            <AnimatedButton title="Home" onPress={() => router.push('/(tabs)/home')} color={ZooColors.jingga} size="medium" icon="🏠" />
          </View>
        </View>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={[ZooColors.kuningLembut, ZooColors.putih, ZooColors.hijauCerah]} style={styles.container}>
      <View style={styles.header}>
        <AnimatedButton title="←" onPress={() => router.back()} color={ZooColors.cokelatKayu} size="small" />
        <Text style={styles.headerTitle}>Hitung Hewan</Text>
        <Text style={styles.headerScore}>{round + 1}/{TOTAL_ROUND}</Text>
      </View>

      <View style={styles.animalDisplay}>
        <Text style={styles.questionText}>Ada berapa hewan ini?</Text>
        <View style={styles.animalGrid}>
          {Array.from({ length: animalCount }, (_, i) => (
            <AnimalCharacter
              key={i}
              emoji={animals[i % animals.length].emoji}
              size={50}
              animationType={i % 2 === 0 ? 'bounce' : 'float'}
            />
          ))}
        </View>
      </View>

      <View style={styles.optionsGrid}>
        {options.map((opt, i) => (
          <TouchableOpacity
            key={i}
            onPress={() => handleAnswer(opt)}
            disabled={selectedAnswer !== null}
            style={[
              styles.optionButton,
              selectedAnswer === opt && isCorrect === true && styles.optionCorrect,
              selectedAnswer === opt && isCorrect === false && styles.optionWrong,
            ]}
          >
            <Text style={styles.optionText}>{opt}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {isCorrect !== null && (
        <View style={styles.feedback}>
          <Text style={[styles.feedbackText, isCorrect ? { color: ZooColors.hijauDaun } : { color: ZooColors.merahCeria }]}>
            {isCorrect ? '✅ Benar!' : `❌ Jawaban: ${animalCount}`}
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
  headerScore: { fontSize: 18, fontWeight: 'bold', color: ZooColors.hijauDaun },
  animalDisplay: { alignItems: 'center', padding: 20 },
  questionText: { fontSize: 18, color: ZooColors.cokelatKayu, marginBottom: 16, fontWeight: '600' },
  animalGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8, maxWidth: width - 40 },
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
  resultSub: { fontSize: 16, color: ZooColors.abu, marginTop: 4 },
  resultButtons: { flexDirection: 'row', gap: 12, marginTop: 20 },
});
