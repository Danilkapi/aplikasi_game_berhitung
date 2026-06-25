import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { ZooColors } from '../../../src/constants/colors';
import { AnimatedButton, ConfettiEffect } from '../../../src/components';
import { speakText } from '../../../src/services/audio';

const { width } = Dimensions.get('window');
const PUZZLE_COUNT = 4;

export default function PuzzleMatematika() {
  const [pieces, setPieces] = useState<number[]>([]);
  const [selectedPiece, setSelectedPiece] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [round, setRound] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [targetAnswer, setTargetAnswer] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    generatePuzzle();
  }, [round]);

  const generatePuzzle = () => {
    const answer = Math.floor(Math.random() * 20) + 5;
    setTargetAnswer(answer);
    const nums: number[] = [];
    let sum = 0;
    for (let i = 0; i < PUZZLE_COUNT - 1; i++) {
      const num = Math.floor(Math.random() * answer * 0.3) + 1;
      nums.push(num);
      sum += num;
    }
    nums.push(answer - sum);
    setPieces(nums.sort(() => Math.random() - 0.5));
    setSelectedPiece(null);
  };

  const handlePiecePress = (num: number) => {
    speakText(`${num}`, 'id-ID');
  };

  const checkAnswer = (num: number) => {
    if (num === targetAnswer) {
      setScore(score + 1);
      speakText('Benar!', 'id-ID');
      if (score + 1 >= 5) setShowConfetti(true);
      setTimeout(() => {
        if (round < 5) {
          setRound(round + 1);
        } else {
          setShowResult(true);
        }
      }, 1000);
    } else {
      speakText('Coba lagi', 'id-ID');
    }
  };

  if (showResult) {
    return (
      <LinearGradient colors={[ZooColors.biruCerah, ZooColors.putih]} style={styles.container}>
        <ConfettiEffect visible={showConfetti} />
        <View style={styles.resultCard}>
          <Text style={styles.resultEmoji}>{score >= 4 ? '🏆' : '🎉'}</Text>
          <Text style={styles.resultTitle}>Skor: {score}/6</Text>
          <AnimatedButton title="Main Lagi" onPress={() => { setRound(0); setScore(0); setShowResult(false); }} color={ZooColors.hijauDaun} size="medium" icon="🔄" />
          <AnimatedButton title="Home" onPress={() => router.push('/(tabs)/home')} color={ZooColors.jingga} size="medium" icon="🏠" style={{ marginTop: 8 }} />
        </View>
      </LinearGradient>
    );
  }

  const sum = pieces.reduce((a, b) => a + b, 0);

  return (
    <LinearGradient colors={[ZooColors.biruCerah, ZooColors.putih, ZooColors.hijauCerah]} style={styles.container}>
      <View style={styles.header}>
        <AnimatedButton title="←" onPress={() => router.back()} color={ZooColors.cokelatKayu} size="small" />
        <Text style={styles.headerTitle}>Puzzle Matematika</Text>
        <Text style={styles.headerScore}>{round + 1}/6</Text>
      </View>

      <View style={styles.puzzleArea}>
        <Text style={styles.questionText}>Susun angka untuk mendapatkan:</Text>
        <Text style={styles.targetAnswer}>{targetAnswer}</Text>
        <Text style={styles.hintText}>Jumlah potongan: {sum}</Text>

        <View style={styles.piecesRow}>
          {pieces.map((num, i) => (
            <TouchableOpacity key={i} style={styles.pieceItem} onPress={() => handlePiecePress(num)}>
              <Text style={styles.pieceText}>{num}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.operatorText}>+ {pieces.join(' + ')} = ?</Text>

        <View style={styles.answerOptions}>
          {[targetAnswer, targetAnswer + 2, targetAnswer - 1, targetAnswer + 5]
            .sort(() => Math.random() - 0.5)
            .slice(0, 3)
            .map((opt, i) => (
              <TouchableOpacity key={i} style={styles.answerButton} onPress={() => checkAnswer(opt)}>
                <Text style={styles.answerText}>{opt}</Text>
              </TouchableOpacity>
            ))}
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, paddingTop: 50 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: ZooColors.hitam },
  headerScore: { fontSize: 18, fontWeight: 'bold', color: ZooColors.biruTua },
  puzzleArea: { alignItems: 'center', padding: 20, marginTop: 20 },
  questionText: { fontSize: 18, color: ZooColors.cokelatKayu, marginBottom: 8, fontWeight: '600' },
  targetAnswer: { fontSize: 48, fontWeight: 'bold', color: ZooColors.hijauDaun, marginBottom: 8 },
  hintText: { fontSize: 14, color: ZooColors.abu, marginBottom: 20 },
  piecesRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 12, marginBottom: 20 },
  pieceItem: { width: 60, height: 60, borderRadius: 12, backgroundColor: ZooColors.kuningCerah, justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.15, shadowRadius: 6, elevation: 4 },
  pieceText: { fontSize: 24, fontWeight: 'bold', color: ZooColors.putih },
  operatorText: { fontSize: 20, color: ZooColors.hitam, marginBottom: 20, fontWeight: '600' },
  answerOptions: { flexDirection: 'row', gap: 12 },
  answerButton: { width: 80, height: 60, borderRadius: 16, backgroundColor: ZooColors.putih, justifyContent: 'center', alignItems: 'center', borderWidth: 3, borderColor: ZooColors.hijauCerah },
  answerText: { fontSize: 24, fontWeight: 'bold', color: ZooColors.hitam },
  resultCard: { margin: 20, backgroundColor: ZooColors.putih, borderRadius: 24, padding: 24, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 16, elevation: 8 },
  resultEmoji: { fontSize: 80 },
  resultTitle: { fontSize: 28, fontWeight: 'bold', color: ZooColors.hitam, marginTop: 8 },
});
