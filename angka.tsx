import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions, Animated as RNAnimated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { ZooColors } from '../../../src/constants/colors';
import { AnimatedButton, AnimalCharacter } from '../../../src/components';
import { speakText } from '../../../src/services/audio';
import { ANIMALS } from '../../../src/constants/animals';

const { width } = Dimensions.get('window');
const ANGKA_LIST = Array.from({ length: 20 }, (_, i) => i + 1);

export default function BelajarAngka() {
  const [selectedAngka, setSelectedAngka] = useState<number | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const fadeAnim = useRef(new RNAnimated.Value(1)).current;

  const angka = ANGKA_LIST[currentIndex];
  const animal = ANIMALS[currentIndex % ANIMALS.length];

  useEffect(() => {
    if (selectedAngka !== null) {
      speakText(`Angka ${selectedAngka}`, 'id-ID');
    }
  }, [selectedAngka]);

  const handleAngkaPress = (num: number) => {
    RNAnimated.sequence([
      RNAnimated.timing(fadeAnim, { toValue: 0, duration: 200, useNativeDriver: true }),
      RNAnimated.timing(fadeAnim, { toValue: 1, duration: 300, useNativeDriver: true }),
    ]).start();
    setSelectedAngka(num);
    setCurrentIndex(num - 1);
  };

  return (
    <LinearGradient colors={[ZooColors.biruCerah, ZooColors.putih]} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <AnimatedButton title="← Kembali" onPress={() => router.back()} color={ZooColors.cokelatKayu} size="small" variant="outline" />
          <Text style={styles.title}>Belajar Angka 1-20</Text>
        </View>

        <RNAnimated.View style={[styles.displayCard, { opacity: fadeAnim }]}>
          <Text style={styles.bigAngka}>{angka}</Text>
          <Text style={styles.angkaText}>Angka {angka}</Text>
          <AnimalCharacter emoji={animal.emoji} name={animal.name} size={80} />
          <View style={styles.countRow}>
            {Array.from({ length: Math.min(angka, 10) }, (_, i) => (
              <Text key={i} style={styles.countEmoji}>{animal.emoji}</Text>
            ))}
          </View>
          <Text style={styles.countText}>{angka} ekor {animal.name}</Text>
        </RNAnimated.View>

        <View style={styles.angkaGrid}>
          {ANGKA_LIST.map((num) => (
            <TouchableAngka
              key={num}
              num={num}
              isSelected={selectedAngka === num}
              onPress={() => handleAngkaPress(num)}
            />
          ))}
        </View>

        <View style={styles.navButtons}>
          <AnimatedButton
            title="← Sebelumnya"
            onPress={() => {
              if (currentIndex > 0) handleAngkaPress(ANGKA_LIST[currentIndex - 1]);
            }}
            color={ZooColors.hijauDaun}
            size="small"
            disabled={currentIndex === 0}
          />
          <AnimatedButton
            title="Selanjutnya →"
            onPress={() => {
              if (currentIndex < ANGKA_LIST.length - 1) handleAngkaPress(ANGKA_LIST[currentIndex + 1]);
            }}
            color={ZooColors.jingga}
            size="small"
            disabled={currentIndex === ANGKA_LIST.length - 1}
          />
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

function TouchableAngka({ num, isSelected, onPress }: { num: number; isSelected: boolean; onPress: () => void }) {
  const scaleAnim = useRef(new RNAnimated.Value(1)).current;

  const handlePress = () => {
    RNAnimated.sequence([
      RNAnimated.spring(scaleAnim, { toValue: 0.85, friction: 4, useNativeDriver: true }),
      RNAnimated.spring(scaleAnim, { toValue: 1, friction: 4, useNativeDriver: true }),
    ]).start();
    onPress();
  };

  return (
    <RNAnimated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <View style={[styles.angkaItem, isSelected && styles.angkaSelected]}>
        <Text style={[styles.angkaItemText, isSelected && styles.angkaSelectedText]} onPress={handlePress}>
          {num}
        </Text>
      </View>
    </RNAnimated.View>
  );
}

const styles = StyleSheet.create({
  scroll: { padding: 16, paddingBottom: 100 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 20 },
  title: { fontSize: 24, fontWeight: 'bold', color: ZooColors.hitam, flex: 1, textAlign: 'center' },
  displayCard: {
    backgroundColor: ZooColors.putih,
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  bigAngka: { fontSize: 80, fontWeight: 'bold', color: ZooColors.hijauDaun },
  angkaText: { fontSize: 20, color: ZooColors.cokelatKayu, marginBottom: 16, fontWeight: '600' },
  countRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 4, marginVertical: 12 },
  countEmoji: { fontSize: 24 },
  countText: { fontSize: 16, color: ZooColors.abu, fontWeight: '500' },
  angkaGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginBottom: 20 },
  angkaItem: { width: (width - 72) / 5, height: (width - 72) / 5, borderRadius: 12, backgroundColor: ZooColors.abuMuda, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: ZooColors.hijauCerah },
  angkaSelected: { backgroundColor: ZooColors.hijauDaun, borderColor: ZooColors.hijauDaun },
  angkaItemText: { fontSize: 20, fontWeight: 'bold', color: ZooColors.hitam },
  angkaSelectedText: { color: ZooColors.putih },
  navButtons: { flexDirection: 'row', justifyContent: 'space-between' },
});
