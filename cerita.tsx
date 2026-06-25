import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { ZooColors } from '../../src/constants/colors';
import { AnimatedButton, AnimalCharacter } from '../../src/components';
import { speakText } from '../../src/services/audio';

const STORIES = [
  {
    title: 'Petualangan Singa Belajar Berhitung',
    emoji: '🦁',
    pages: [
      { text: 'Di kebun binatang yang indah, hiduplah Singa yang bernama Leo. Leo ingin belajar berhitung.', animal: '🦁' },
      { text: 'Leo melihat 3 ekor Gajah sedang mandi di sungai. Lalu datang 2 ekor Gajah lagi. Ada berapa total Gajah?', question: '3 + 2 = ?', answer: 5, animal: '🐘' },
      { text: 'Wah, benar! Ada 5 ekor Gajah! Leo senang sekali bisa berhitung.', animal: '🐘' },
      { text: 'Kemudian Leo bertemu 4 ekor Monyet yang sedang bermain pisang. 1 ekor Monyet pergi. Berapa sisa Monyet?', question: '4 - 1 = ?', answer: 3, animal: '🐒' },
      { text: 'Hebat! Sisa 3 ekor Monyet. Leo semakin pintar berhitung!', animal: '🐒' },
    ],
  },
  {
    title: 'Jerapah dan Angka-Angka',
    emoji: '🦒',
    pages: [
      { text: 'Jerapah bernama Jemi suka sekali dengan angka. Ia ingin berbagi makanan dengan teman-temannya.', animal: '🦒' },
      { text: 'Jemi memiliki 6 buah apel. Ia ingin membaginya sama rata dengan 2 temannya. Berapa apel masing-masing?', question: '6 ÷ 2 = ?', answer: 3, animal: '🦒' },
      { text: 'Pintar! Masing-masing mendapat 3 apel. Semua teman Jemi senang!', animal: '🎉' },
    ],
  },
];

export default function CeritaScreen() {
  const [selectedStory, setSelectedStory] = useState<number | null>(null);
  const [pageIndex, setPageIndex] = useState(0);
  const [showQuestion, setShowQuestion] = useState(false);
  const [answerResult, setAnswerResult] = useState<boolean | null>(null);
  const [storyScore, setStoryScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const handleSelectStory = (index: number) => {
    setSelectedStory(index);
    setPageIndex(0);
    setShowQuestion(false);
    setAnswerResult(null);
    setStoryScore(0);
    setFinished(false);
  };

  const story = selectedStory !== null ? STORIES[selectedStory] : null;

  const handleNextPage = () => {
    if (!story) return;
    if (pageIndex < story.pages.length - 1) {
      const nextPage = story.pages[pageIndex + 1];
      setPageIndex(pageIndex + 1);
      setShowQuestion(!!nextPage.question);
      setAnswerResult(null);
      if (nextPage.animal) speakText(nextPage.text.split('.')[0], 'id-ID');
    } else {
      setFinished(true);
    }
  };

  const handleAnswer = (ans: number) => {
    if (!story) return;
    const currentPage = story.pages[pageIndex];
    const benar = ans === currentPage.answer;
    setAnswerResult(benar);
    if (benar) setStoryScore(storyScore + 1);
    speakText(benar ? 'Jawaban tepat!' : `Jawabannya ${currentPage.answer}`, 'id-ID');
  };

  if (finished && story) {
    return (
      <LinearGradient colors={[ZooColors.kuningLembut, ZooColors.putih]} style={styles.container}>
        <View style={styles.finishCard}>
          <Text style={styles.finishEmoji}>📖</Text>
          <Text style={styles.finishTitle}>Cerita Selesai!</Text>
          <Text style={styles.finishSubtitle}>{story.title}</Text>
          <Text style={styles.finishScore}>Jawaban Benar: {storyScore}/{story.pages.filter(p => p.question).length}</Text>
          <AnimalCharacter emoji={story.emoji} size={80} />
          <View style={styles.finishButtons}>
            <AnimatedButton title="Cerita Lain" onPress={() => setSelectedStory(null)} color={ZooColors.hijauDaun} size="medium" icon="📚" />
            <AnimatedButton title="Home" onPress={() => router.push('/(tabs)/home')} color={ZooColors.jingga} size="medium" icon="🏠" />
          </View>
        </View>
      </LinearGradient>
    );
  }

  if (!story) {
    return (
      <LinearGradient colors={[ZooColors.biruCerah, ZooColors.putih]} style={styles.container}>
        <View style={styles.header}>
          <AnimatedButton title="←" onPress={() => router.back()} color={ZooColors.cokelatKayu} size="small" />
          <Text style={styles.headerTitle}>Cerita Interaktif</Text>
        </View>
        <Text style={styles.subtitle}>Pilih cerita yang ingin kamu baca!</Text>
        {STORIES.map((s, i) => (
          <TouchableOpacity key={i} style={styles.storyCard} onPress={() => handleSelectStory(i)}>
            <Text style={styles.storyEmoji}>{s.emoji}</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.storyTitle}>{s.title}</Text>
              <Text style={styles.storyPages}>{s.pages.length} halaman cerita</Text>
            </View>
            <Text style={styles.storyArrow}>→</Text>
          </TouchableOpacity>
        ))}
      </LinearGradient>
    );
  }

  const currentPage = story.pages[pageIndex];

  return (
    <LinearGradient colors={[ZooColors.kuningLembut, ZooColors.putih, ZooColors.hijauCerah]} style={styles.container}>
      <View style={styles.storyHeader}>
        <AnimatedButton title="←" onPress={() => setSelectedStory(null)} color={ZooColors.cokelatKayu} size="small" />
        <Text style={styles.pageIndicator}>{pageIndex + 1}/{story.pages.length}</Text>
      </View>

      <ScrollView contentContainerStyle={styles.storyContent}>
        <AnimalCharacter emoji={currentPage.animal || '🦁'} size={100} />
        <Text style={styles.storyText}>{currentPage.text}</Text>

        {currentPage.question && (
          <View style={styles.questionBox}>
            <Text style={styles.questionLabel}>Soal Cerita:</Text>
            <Text style={styles.questionText}>{currentPage.question}</Text>
            {showQuestion && (
              <View style={styles.answerOptions}>
                {[currentPage.answer!, currentPage.answer! + 1, Math.max(1, currentPage.answer! - 1)]
                  .sort(() => Math.random() - 0.5)
                  .map((opt, i) => (
                    <TouchableOpacity key={i} style={styles.answerButton} onPress={() => handleAnswer(opt)} disabled={answerResult !== null}>
                      <Text style={styles.answerText}>{opt}</Text>
                    </TouchableOpacity>
                  ))}
              </View>
            )}
            {answerResult !== null && (
              <Text style={[styles.answerFeedback, answerResult ? { color: ZooColors.hijauDaun } : { color: ZooColors.merahCeria }]}>
                {answerResult ? '✅ Mantap!' : '❌ Coba lagi!'}
              </Text>
            )}
          </View>
        )}
      </ScrollView>

      <View style={styles.navButtons}>
        <AnimatedButton title="Lanjut →" onPress={handleNextPage} color={ZooColors.hijauDaun} size="medium" icon="📖" />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, paddingTop: 50 },
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: ZooColors.hitam },
  subtitle: { fontSize: 16, color: ZooColors.abu, textAlign: 'center', marginBottom: 20 },
  storyCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: ZooColors.putih, margin: 16, padding: 20, borderRadius: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 10, elevation: 5 },
  storyEmoji: { fontSize: 40, marginRight: 16 },
  storyTitle: { fontSize: 16, fontWeight: 'bold', color: ZooColors.hitam },
  storyPages: { fontSize: 13, color: ZooColors.abu, marginTop: 4 },
  storyArrow: { fontSize: 24, color: ZooColors.abu },
  storyHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, paddingTop: 50 },
  pageIndicator: { fontSize: 16, color: ZooColors.abu, fontWeight: '600' },
  storyContent: { alignItems: 'center', padding: 24 },
  storyText: { fontSize: 18, color: ZooColors.hitam, textAlign: 'center', lineHeight: 28, marginTop: 20 },
  questionBox: { backgroundColor: ZooColors.putih, borderRadius: 20, padding: 20, marginTop: 20, width: '100%', alignItems: 'center' },
  questionLabel: { fontSize: 14, color: ZooColors.abu, fontWeight: '600' },
  questionText: { fontSize: 28, fontWeight: 'bold', color: ZooColors.hijauDaun, marginVertical: 12 },
  answerOptions: { flexDirection: 'row', gap: 12 },
  answerButton: { width: 70, height: 50, borderRadius: 12, backgroundColor: ZooColors.kuningLembut, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: ZooColors.kuningCerah },
  answerText: { fontSize: 22, fontWeight: 'bold', color: ZooColors.hitam },
  answerFeedback: { fontSize: 18, fontWeight: 'bold', marginTop: 12 },
  navButtons: { padding: 20, alignItems: 'center' },
  finishCard: { margin: 20, backgroundColor: ZooColors.putih, borderRadius: 24, padding: 24, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 16, elevation: 8 },
  finishEmoji: { fontSize: 60 },
  finishTitle: { fontSize: 28, fontWeight: 'bold', color: ZooColors.hitam, marginTop: 8 },
  finishSubtitle: { fontSize: 16, color: ZooColors.abu, marginTop: 4 },
  finishScore: { fontSize: 18, color: ZooColors.hijauDaun, fontWeight: '600', marginTop: 12 },
  finishButtons: { flexDirection: 'row', gap: 12, marginTop: 20 },
});
