import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Alert, KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { ZooColors } from '../../src/constants/colors';
import { AnimatedButton, AnimalCharacter } from '../../src/components';
import { registerUser, addAnak } from '../../src/services/firebase';
import { StorageService } from '../../src/services/storage';
import { AVATARS } from '../../src/constants/gameData';

export default function RegisterScreen() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [namaOrtu, setNamaOrtu] = useState('');
  const [namaAnak, setNamaAnak] = useState('');
  const [umurAnak, setUmurAnak] = useState('');
  const [avatarAnak, setAvatarAnak] = useState(AVATARS[0]);
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!email || !password || !namaOrtu) {
      Alert.alert('Lengkapi Data', 'Semua data orang tua harus diisi!');
      return;
    }
    if (password.length < 6) {
      Alert.alert('Password', 'Password minimal 6 karakter!');
      return;
    }
    setLoading(true);
    try {
      const user = await registerUser(email, password, namaOrtu);
      await StorageService.saveUserSession({ uid: user.uid, email: user.email });
      setStep(2);
    } catch (error: any) {
      let message = 'Gagal mendaftar. Coba lagi!';
      if (error.code === 'auth/email-already-in-use') message = 'Email sudah terdaftar!';
      Alert.alert('Registrasi Gagal', message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddAnak = async () => {
    if (!namaAnak || !umurAnak) {
      Alert.alert('Lengkapi Data', 'Nama dan umur anak harus diisi!');
      return;
    }
    const umur = parseInt(umurAnak);
    if (isNaN(umur) || umur < 2 || umur > 15) {
      Alert.alert('Umur', 'Umur anak harus antara 2-15 tahun');
      return;
    }
    setLoading(true);
    try {
      const session = await StorageService.getUserSession();
      if (session?.uid) {
        await addAnak(session.uid, { nama: namaAnak, umur, avatar: avatarAnak });
        Alert.alert('Selamat Datang!', `Halo ${namaAnak}! Ayo belajar bersama!`, [
          { text: 'Mulai!', onPress: () => router.replace('/(tabs)/home') }
        ]);
      }
    } catch (error) {
      Alert.alert('Error', 'Gagal menyimpan data anak');
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient colors={[ZooColors.kuningLembut, ZooColors.putih, ZooColors.hijauCerah]} style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scroll}>
          <AnimalCharacter emoji="🐘" size={70} animationType="float" />

          {step === 1 ? (
            <>
              <Text style={styles.title}>Daftar Yuk!</Text>
              <Text style={styles.subtitle}>Buat akun orang tua</Text>
              <View style={styles.form}>
                <Text style={styles.label}>Nama Orang Tua</Text>
                <TextInput style={styles.input} placeholder="Nama lengkap" placeholderTextColor={ZooColors.abu} value={namaOrtu} onChangeText={setNamaOrtu} />
                <Text style={styles.label}>Email</Text>
                <TextInput style={styles.input} placeholder="contoh@email.com" placeholderTextColor={ZooColors.abu} value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
                <Text style={styles.label}>Password</Text>
                <TextInput style={styles.input} placeholder="Minimal 6 karakter" placeholderTextColor={ZooColors.abu} value={password} onChangeText={setPassword} secureTextEntry />
                <AnimatedButton title={loading ? 'Memuat...' : 'Daftar'} onPress={handleRegister} color={ZooColors.jingga} size="large" icon="📝" disabled={loading} style={{ marginTop: 20 }} />
              </View>
            </>
          ) : (
            <>
              <Text style={styles.title}>Data Anak</Text>
              <Text style={styles.subtitle}>Masukkan data anakmu!</Text>
              <View style={styles.form}>
                <Text style={styles.label}>Nama Anak</Text>
                <TextInput style={styles.input} placeholder="Nama panggilan" placeholderTextColor={ZooColors.abu} value={namaAnak} onChangeText={setNamaAnak} />
                <Text style={styles.label}>Umur Anak</Text>
                <TextInput style={styles.input} placeholder="4-8 tahun" placeholderTextColor={ZooColors.abu} value={umurAnak} onChangeText={setUmurAnak} keyboardType="numeric" />
                <Text style={styles.label}>Pilih Avatar</Text>
                <View style={styles.avatarRow}>
                  {AVATARS.map((a) => (
                    <TouchableOpacity key={a} onPress={() => setAvatarAnak(a)} style={[styles.avatarItem, avatarAnak === a && styles.avatarSelected]}>
                      <Text style={styles.avatarEmoji}>{a}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
                <AnimatedButton title={loading ? 'Memuat...' : 'Selesai!'} onPress={handleAddAnak} color={ZooColors.hijauDaun} size="large" icon="🎉" disabled={loading} style={{ marginTop: 20 }} />
              </View>
            </>
          )}

          <AnimatedButton title="Kembali" onPress={() => step === 1 ? router.back() : setStep(1)} color={ZooColors.cokelatKayu} size="small" variant="outline" style={{ marginTop: 16 }} />
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  title: { fontSize: 36, fontWeight: 'bold', color: ZooColors.hijauDaun, marginTop: 8 },
  subtitle: { fontSize: 16, color: ZooColors.cokelatMuda, marginBottom: 24 },
  form: { width: '100%', maxWidth: 400, backgroundColor: ZooColors.putih, borderRadius: 24, padding: 24, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 12, elevation: 5 },
  label: { fontSize: 14, fontWeight: '600', color: ZooColors.hitam, marginBottom: 6, marginTop: 12 },
  input: { backgroundColor: ZooColors.abuMuda, borderRadius: 12, padding: 14, fontSize: 16, color: ZooColors.hitam, borderWidth: 1, borderColor: ZooColors.hijauCerah },
  avatarRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center' },
  avatarItem: { padding: 8, borderRadius: 16, borderWidth: 2, borderColor: 'transparent' },
  avatarSelected: { borderColor: ZooColors.kuningCerah, backgroundColor: ZooColors.kuningLembut },
  avatarEmoji: { fontSize: 32 },
});
