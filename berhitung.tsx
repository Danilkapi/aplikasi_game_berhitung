import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { ZooColors } from '../../../src/constants/colors';
import { AnimatedButton } from '../../../src/components';
import { speakText } from '../../../src/services/audio';

const MATERI_LIST = [
  {
    title: 'Penjumlahan',
    emoji: '➕',
    color: '#4CAF50',
    desc: 'Belajar cara menjumlahkan angka',
    contoh: '2 + 3 = 5',
    route: '/(tabs)/game/penjumlahan',
  },
  {
    title: 'Pengurangan',
    emoji: '➖',
    color: '#FF9800',
    desc: 'Belajar cara mengurangkan angka',
    contoh: '5 - 2 = 3',
    route: '/(tabs)/game/pengurangan',
  },
  {
    title: 'Perkalian',
    emoji: '✖️',
    color: '#2196F3',
    desc: 'Belajar cara perkalian dasar',
    contoh: '2 × 3 = 6',
    route: '/(tabs)/game/perkalian',
  },
  {
    title: 'Pembagian',
    emoji: '➗',
    color: '#9C27B0',
    desc: 'Belajar cara pembagian sederhana',
    contoh: '6 ÷ 2 = 3',
    route: '/(tabs)/game/pembagian',
  },
];

export default function BelajarBerhitung() {
  return (
    <LinearGradient colors={[ZooColors.biruCerah, ZooColors.putih]} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <AnimatedButton title="← Kembali" onPress={() => router.back()} color={ZooColors.cokelatKayu} size="small" variant="outline" />
          <Text style={styles.title}>Belajar Berhitung</Text>
        </View>

        <Text style={styles.subtitle}>
          Pilih materi yang ingin dipelajari!
        </Text>

        {MATERI_LIST.map((materi, i) => (
          <MateriCard key={i} {...materi} />
        ))}
      </ScrollView>
    </LinearGradient>
  );
}

function MateriCard({ title, emoji, color, desc, contoh, route }: {
  title: string; emoji: string; color: string; desc: string; contoh: string; route: string;
}) {
  const handleLearn = () => {
    speakText(`Mari belajar ${title}`, 'id-ID');
    router.push(route);
  };

  return (
    <View style={[styles.materiCard, { borderLeftColor: color }]}>
      <View style={styles.materiHeader}>
        <Text style={styles.materiEmoji}>{emoji}</Text>
        <View style={{ flex: 1 }}>
          <Text style={styles.materiTitle}>{title}</Text>
          <Text style={styles.materiDesc}>{desc}</Text>
        </View>
      </View>
      <View style={styles.contohBox}>
        <Text style={styles.contohLabel}>Contoh:</Text>
        <Text style={[styles.contohText, { color }]}>{contoh}</Text>
      </View>
      <View style={styles.materiVisual}>
        <Text style={styles.visualEmoji}>
          {emoji === '➕' ? '🦁 + 🐘 = ?' : ''}
          {emoji === '➖' ? '🦒 - 🦓 = ?' : ''}
          {emoji === '✖️' ? '🐒 × 🐼 = ?' : ''}
          {emoji === '➗' ? '🐯 ÷ 🐰 = ?' : ''}
        </Text>
      </View>
      <AnimatedButton title={`Belajar ${title}`} onPress={handleLearn} color={color} size="medium" icon={emoji} />
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: { padding: 16, paddingBottom: 100 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 16 },
  title: { fontSize: 24, fontWeight: 'bold', color: ZooColors.hitam, flex: 1, textAlign: 'center' },
  subtitle: { fontSize: 16, color: ZooColors.cokelatMuda, textAlign: 'center', marginBottom: 20 },
  materiCard: {
    backgroundColor: ZooColors.putih,
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    borderLeftWidth: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  materiHeader: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  materiEmoji: { fontSize: 40 },
  materiTitle: { fontSize: 20, fontWeight: 'bold', color: ZooColors.hitam },
  materiDesc: { fontSize: 13, color: ZooColors.abu, marginTop: 2 },
  contohBox: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 12, backgroundColor: ZooColors.abuMuda, padding: 10, borderRadius: 12 },
  contohLabel: { fontSize: 14, color: ZooColors.abu, fontWeight: '500' },
  contohText: { fontSize: 18, fontWeight: 'bold' },
  materiVisual: { alignItems: 'center', marginVertical: 12 },
  visualEmoji: { fontSize: 20, letterSpacing: 4 },
});
