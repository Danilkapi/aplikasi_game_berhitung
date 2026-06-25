import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { ZooColors } from '../../src/constants/colors';
import { AnimatedButton, AnimalCharacter } from '../../src/components';

const FAQS = [
  { q: 'Apa itu ZooMath?', a: 'ZooMath adalah aplikasi belajar berhitung untuk anak usia 4-8 tahun dengan tema kebun binatang. Dilengkapi AI yang menyesuaikan kesulitan soal!' },
  { q: 'Bagaimana cara memulai?', a: 'Download aplikasi, daftar akun orang tua, masukkan data anak, lalu langsung bisa belajar!' },
  { q: 'Apakah bisa digunakan offline?', a: 'Beberapa fitur bisa digunakan offline, namun untuk menyimpan progress dan leaderboard perlu koneksi internet.' },
  { q: 'Bagaimana sistem AI bekerja?', a: 'AI menganalisis jawaban anak dan menyesuaikan kesulitan soal secara otomatis. Semakin sering belajar, AI semakin pintar!' },
  { q: 'Apakah aman untuk anak?', a: 'Sangat aman! ZooMath dirancang khusus untuk anak-anak, tanpa iklan, dan dengan fitur kontrol orang tua.' },
  { q: 'Bagaimana cara mendapatkan reward?', a: 'Selesaikan soal, dapatkan XP dan bintang. Kumpulkan untuk membuka berbagai reward keren!' },
  { q: 'Apa itu Adaptive Learning?', a: 'Fitur AI yang menyesuaikan tingkat kesulitan soal berdasarkan kemampuan anak. Soal akan otomatis lebih mudah/sulit sesuai performa.' },
  { q: 'Apakah data anak aman?', a: 'Data disimpan dengan aman menggunakan Firebase. Orang tua bisa melihat progress kapan saja.' },
];

const GUIDES = [
  { title: 'Belajar Angka', icon: '🔢', desc: 'Pelajari angka 1-20 dengan gambar hewan lucu' },
  { title: 'Belajar Berhitung', icon: '🧮', desc: 'Pilih materi: Penjumlahan, Pengurangan, Perkalian, Pembagian' },
  { title: 'Game Interaktif', icon: '🎮', desc: 'Mainkan game seru sambil belajar berhitung' },
  { title: 'Kuis & Tantangan', icon: '⚡', desc: 'Uji kemampuan dengan kuis campuran dan tantangan waktu' },
  { title: 'Reward & Leaderboard', icon: '🏆', desc: 'Kumpulkan reward dan bersaing di leaderboard' },
  { title: 'AI Rekomendasi', icon: '🤖', desc: 'Dapatkan rekomendasi belajar dari AI cerdas' },
];

export default function BantuanScreen() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <LinearGradient colors={[ZooColors.biruCerah, ZooColors.putih]} style={styles.container}>
      <View style={styles.header}>
        <AnimatedButton title="←" onPress={() => router.back()} color={ZooColors.cokelatKayu} size="small" />
        <Text style={styles.headerTitle}>Bantuan</Text>
      </View>
      <ScrollView contentContainerStyle={styles.scroll}>
        <AnimalCharacter emoji="📖" size={60} />
        <Text style={styles.title}>Panduan ZooMath</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📚 Panduan Penggunaan</Text>
          {GUIDES.map((guide, i) => (
            <View key={i} style={styles.guideCard}>
              <Text style={styles.guideIcon}>{guide.icon}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.guideTitle}>{guide.title}</Text>
                <Text style={styles.guideDesc}>{guide.desc}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>❓ FAQ</Text>
          {FAQS.map((faq, i) => (
            <View key={i} style={styles.faqItem}>
              <TouchableOpacity style={styles.faqQuestion} onPress={() => setExpandedFaq(expandedFaq === i ? null : i)}>
                <Text style={styles.faqQ}>{faq.q}</Text>
                <Text style={styles.faqToggle}>{expandedFaq === i ? '▲' : '▼'}</Text>
              </TouchableOpacity>
              {expandedFaq === i && (
                <Text style={styles.faqA}>{faq.a}</Text>
              )}
            </View>
          ))}
        </View>

        <View style={styles.contactSection}>
          <Text style={styles.contactTitle}>Butuh bantuan lebih lanjut?</Text>
          <Text style={styles.contactEmail}>Email: support@zoomath.com</Text>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, paddingTop: 50 },
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: ZooColors.hitam },
  scroll: { padding: 16, paddingBottom: 100 },
  title: { fontSize: 24, fontWeight: 'bold', color: ZooColors.hitam, textAlign: 'center', marginVertical: 12 },
  section: { width: '100%', backgroundColor: ZooColors.putih, borderRadius: 20, padding: 16, marginBottom: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 6, elevation: 3 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: ZooColors.hijauDaun, marginBottom: 12 },
  guideCard: { flexDirection: 'row', alignItems: 'center', padding: 12, marginBottom: 8, backgroundColor: ZooColors.abuMuda, borderRadius: 12, gap: 12 },
  guideIcon: { fontSize: 28 },
  guideTitle: { fontSize: 15, fontWeight: 'bold', color: ZooColors.hitam },
  guideDesc: { fontSize: 12, color: ZooColors.abu, marginTop: 2 },
  faqItem: { borderBottomWidth: 1, borderBottomColor: ZooColors.abuMuda, paddingVertical: 12 },
  faqQuestion: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  faqQ: { fontSize: 15, fontWeight: '600', color: ZooColors.hitam, flex: 1 },
  faqToggle: { fontSize: 12, color: ZooColors.abu, marginLeft: 8 },
  faqA: { fontSize: 14, color: ZooColors.cokelatMuda, marginTop: 8, lineHeight: 20 },
  contactSection: { alignItems: 'center', padding: 20 },
  contactTitle: { fontSize: 16, fontWeight: '600', color: ZooColors.hitam },
  contactEmail: { fontSize: 14, color: ZooColors.abu, marginTop: 4 },
});
