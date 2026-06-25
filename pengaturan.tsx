import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Switch, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { ZooColors } from '../../src/constants/colors';
import { AnimatedButton, AnimalCharacter } from '../../src/components';
import { StorageService } from '../../src/services/storage';
import { logoutUser } from '../../src/services/firebase';

export default function PengaturanScreen() {
  const [music, setMusic] = useState(true);
  const [sound, setSound] = useState(true);
  const [voice, setVoice] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    const musicSettings = await StorageService.getMusicSettings();
    const soundSettings = await StorageService.getSoundSettings();
    const darkSettings = await StorageService.getDarkMode();
    const notifSettings = await StorageService.getNotifications();

    if (musicSettings) setMusic(musicSettings.enabled);
    if (soundSettings) setSound(soundSettings.enabled);
    if (darkSettings) setDarkMode(darkSettings.enabled);
    if (notifSettings) setNotifications(notifSettings.enabled);
  };

  const toggleMusic = async (val: boolean) => {
    setMusic(val);
    await StorageService.saveMusicSettings(val);
  };

  const toggleSound = async (val: boolean) => {
    setSound(val);
    await StorageService.saveSoundSettings(val);
  };

  const toggleDarkMode = async (val: boolean) => {
    setDarkMode(val);
    await StorageService.saveDarkMode(val);
  };

  const toggleNotifications = async (val: boolean) => {
    setNotifications(val);
    await StorageService.saveNotifications(val);
  };

  const handleReset = () => {
    Alert.alert(
      'Reset Progress',
      'Apakah kamu yakin ingin menghapus semua data? Data tidak bisa dikembalikan!',
      [
        { text: 'Batal', style: 'cancel' },
        { text: 'Reset', style: 'destructive', onPress: async () => {
          await StorageService.clearAll();
          Alert.alert('Selesai', 'Semua data telah direset');
        }},
      ]
    );
  };

  const handleLogout = () => {
    Alert.alert('Logout', 'Keluar dari akun?', [
      { text: 'Batal', style: 'cancel' },
      { text: 'Logout', onPress: async () => {
        await logoutUser();
        router.replace('/landing');
      }},
    ]);
  };

  return (
    <LinearGradient colors={[ZooColors.biruCerah, ZooColors.putih]} style={styles.container}>
      <View style={styles.header}>
        <AnimatedButton title="←" onPress={() => router.back()} color={ZooColors.cokelatKayu} size="small" />
        <Text style={styles.headerTitle}>Pengaturan</Text>
      </View>
      <ScrollView contentContainerStyle={styles.scroll}>
        <AnimalCharacter emoji="⚙️" size={60} />
        <Text style={styles.subtitle}>Atur sesuai keinginanmu</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Audio</Text>
          <SettingRow label="Musik Latar" emoji="🎵" value={music} onValueChange={toggleMusic} />
          <SettingRow label="Efek Suara" emoji="🔊" value={sound} onValueChange={toggleSound} />
          <SettingRow label="Voice Pembelajaran" emoji="🗣️" value={voice} onValueChange={async (v) => { setVoice(v); await StorageService.saveData('voice_settings', { enabled: v }); }} />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tampilan</Text>
          <SettingRow label="Dark Mode" emoji="🌙" value={darkMode} onValueChange={toggleDarkMode} />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notifikasi</Text>
          <SettingRow label="Notifikasi Belajar" emoji="🔔" value={notifications} onValueChange={toggleNotifications} />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Akun</Text>
          <AnimatedButton title="Logout" onPress={handleLogout} color={ZooColors.merahCeria} size="medium" icon="🚪" />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Data</Text>
          <AnimatedButton title="Reset Progress" onPress={handleReset} color={ZooColors.cokelatKayu} size="small" icon="🗑️" variant="outline" />
        </View>

        <Text style={styles.version}>ZooMath v1.0.0</Text>
      </ScrollView>
    </LinearGradient>
  );
}

function SettingRow({ label, emoji, value, onValueChange }: { label: string; emoji: string; value: boolean; onValueChange: (val: boolean) => void }) {
  return (
    <View style={styles.settingRow}>
      <Text style={styles.settingEmoji}>{emoji}</Text>
      <Text style={styles.settingLabel}>{label}</Text>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: ZooColors.abuMuda, true: ZooColors.hijauCerah }}
        thumbColor={value ? ZooColors.hijauDaun : ZooColors.abu}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, paddingTop: 50 },
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: ZooColors.hitam },
  scroll: { padding: 16, alignItems: 'center', paddingBottom: 100 },
  subtitle: { fontSize: 16, color: ZooColors.abu, marginBottom: 24 },
  section: { width: '100%', backgroundColor: ZooColors.putih, borderRadius: 20, padding: 16, marginBottom: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 6, elevation: 3 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: ZooColors.hijauDaun, marginBottom: 12 },
  settingRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: ZooColors.abuMuda },
  settingEmoji: { fontSize: 22, marginRight: 12 },
  settingLabel: { fontSize: 16, color: ZooColors.hitam, flex: 1 },
  version: { fontSize: 12, color: ZooColors.abu, marginTop: 16 },
});
