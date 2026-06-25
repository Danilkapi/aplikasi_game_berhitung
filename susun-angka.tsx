import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { ZooColors } from '../../../src/constants/colors';
import { AnimatedButton, ConfettiEffect } from '../../../src/components';
import { speakText } from '../../../src/services/audio';

const { width } = Dimensions.get('window');

export default function SusunAngka() {
  const [numbers, setNumbers] = useState<number[]>([]);
  const [sorted, setSorted] = useState<number[]>([]);
  const [source, setSource] = useState<number[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [round, setRound] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    generateGame();
  }, [round]);

  const generateGame = () => {
    const count = 4 + Math.floor(Math.random() * 3);
    const nums: number[] = [];
    const start = Math.floor(Math.random() * 10) + 1;
    for (let i = 0; i < count; i++) {
      nums.push(start + i);
    }
    setNumbers(nums);
    setSorted([]);
    setSource([...nums].sort(() => Math.random() - 0.5));
  };

  const handleNumberPress = (num: number, index: number) => {
    const newSource = [...source];
    newSource.splice(index, 1);
    setSource(newSource);
    setSorted([...sorted, num]);
  };

  const handleUndo = () => {
    if (sorted.length === 0) return;
    const lastNum = sorted[sorted.length - 1];
    setSorted(sorted.slice(0, -1));
    setSource([...source, lastNum]);
  };

  const handleCheck = () => {
    const isCorrect = sorted.every((num, i) => num === numbers[i]);
    if (isCorrect) {
      speakText('Benar! Urutannya tepat!', 'id-ID');
      const newScore = score + 1;
      setScore(newScore);
      if (newScore >= 5) setShowConfetti(true);
      setTimeout(() => {
        if (round < 5) {
          setRound(round + 1);
        } else {
          setShowResult(true);
        }
      }, 1500);
    } else {
      speakText('Urutannya belum tepat, coba lagi', 'id-ID');
    }
  };

  if (showResult) {
    return (
      <LinearGradient colors={[ZooColors.hijauCerah, ZooColors.putih]} style={styles.container}>
        <ConfettiEffect visible={showConfetti} />
        <View style={styles.resultCard}>
          <Text style={styles.resultEmoji}>{score >= 4 ? '🏆' : '🎉'}</Text>
          <Text style={styles.resultTitle}>Skor: {score}/6</Text>
          <AnimatedButton title="Main Lagi" onPress={() => { setRound(0); setScore(0); setShowResult(false); setSorted([]); }} color={ZooColors.hijauDaun} size="medium" icon="🔄" />
          <AnimatedButton title="Home" onPress={() => router.push('/(tabs)/home')} color={ZooColors.jingga} size="medium" icon="🏠" style={{ marginTop: 8 }} />
        </View>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={[ZooColors.hijauCerah, ZooColors.putih]} style={styles.container}>
      <View style={styles.header}>
        <AnimatedButton title="←" onPress={() => router.back()} color={ZooColors.cokelatKayu} size="small" />
        <Text style={styles.headerTitle}>Susun Angka</Text>
        <Text style={styles.headerScore}>{round + 1}/6</Text>
      </View>

      <View style={styles.gameArea}>
        <Text style={styles.instruction}>Urutkan angka dari yang terkecil!</Text>

        <View style={styles.sortedArea}>
          <Text style={styles.areaLabel}>Urutanmu:</Text>
          <View style={styles.slotRow}>
            {numbers.map((_, i) => (
              <View key={i} style={[styles.slot, sorted[i] !== undefined && styles.slotFilled]}>
                {sorted[i] !== undefined && <Text style={styles.slotText}>{sorted[i]}</Text>}
              </View>
            ))}
          </View>
        </View>

        <View style={styles.sourceArea}>
          <Text style={styles.areaLabel}>Pilih angka:</Text>
          <View style={styles.sourceRow}>
            {source.map((num, i) => (
              <TouchableOpacity key={i} style={styles.sourceItem} onPress={() => handleNumberPress(num, i)}>
                <Text style={styles.sourceText}>{num}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.actions}>
          <AnimatedButton title="Undo" onPress={handleUndo} color={ZooColors.cokelatKayu} size="small" icon="↩️" />
          <AnimatedButton title="Periksa" onPress={handleCheck} color={ZooColors.hijauDaun} size="small" icon="✅" />
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, paddingTop: 50 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: ZooColors.hitam },
  headerScore: { fontSize: 18, fontWeight: 'bold', color: ZooColors.hijauDaun },
  gameArea: { alignItems: 'center', padding: 20, marginTop: 20 },
  instruction: { fontSize: 18, color: ZooColors.cokelatKayu, marginBottom: 24, fontWeight: '600' },
  sortedArea: { width: '100%', alignItems: 'center', marginBottom: 24 },
  areaLabel: { fontSize: 14, color: ZooColors.abu, marginBottom: 8, alignSelf: 'flex-start' },
  slotRow: { flexDirection: 'row', gap: 8, flexWrap: 'wrap', justifyContent: 'center' },
  slot: { width: 60, height: 60, borderRadius: 12, backgroundColor: ZooColors.abuMuda, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderStyle: 'dashed', borderColor: ZooColors.hijauCerah },
  slotFilled: { backgroundColor: ZooColors.hijauCerah, borderStyle: 'solid', borderColor: ZooColors.hijauDaun },
  slotText: { fontSize: 24, fontWeight: 'bold', color: ZooColors.hitam },
  sourceArea: { width: '100%', alignItems: 'center', marginBottom: 24 },
  sourceRow: { flexDirection: 'row', gap: 8, flexWrap: 'wrap', justifyContent: 'center' },
  sourceItem: { width: 60, height: 60, borderRadius: 12, backgroundColor: ZooColors.putih, justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.15, shadowRadius: 6, elevation: 4, borderWidth: 2, borderColor: ZooColors.kuningCerah },
  sourceText: { fontSize: 24, fontWeight: 'bold', color: ZooColors.hitam },
  actions: { flexDirection: 'row', gap: 16 },
  resultCard: { margin: 20, backgroundColor: ZooColors.putih, borderRadius: 24, padding: 24, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 16, elevation: 8 },
  resultEmoji: { fontSize: 80 },
  resultTitle: { fontSize: 28, fontWeight: 'bold', color: ZooColors.hitam, marginTop: 8 },
});
