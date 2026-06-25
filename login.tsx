import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { ZooColors } from '../../src/constants/colors';
import { AnimatedButton, AnimalCharacter } from '../../src/components';
import { loginUser } from '../../src/services/firebase';
import { StorageService } from '../../src/services/storage';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Oops!', 'Email dan password harus diisi ya!');
      return;
    }
    setLoading(true);
    try {
      const user = await loginUser(email, password);
      await StorageService.saveUserSession({ uid: user.uid, email: user.email });
      router.replace('/(tabs)/home');
    } catch (error: any) {
      let message = 'Gagal login. Coba lagi ya!';
      if (error.code === 'auth/user-not-found') message = 'Email belum terdaftar!';
      else if (error.code === 'auth/wrong-password') message = 'Password salah!';
      else if (error.code === 'auth/invalid-email') message = 'Email tidak valid!';
      Alert.alert('Login Gagal', message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient colors={[ZooColors.biruCerah, ZooColors.putih, ZooColors.hijauCerah]} style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scroll}>
          <AnimalCharacter emoji="🦁" size={80} animationType="bounce" />
          <Text style={styles.title}>Masuk Yuk!</Text>
          <Text style={styles.subtitle}>Orang tua, silakan login</Text>

          <View style={styles.form}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder="contoh@email.com"
              placeholderTextColor={ZooColors.abu}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <Text style={styles.label}>Password</Text>
            <View style={styles.passwordContainer}>
              <TextInput
                style={[styles.input, { flex: 1 }]}
                placeholder="Masukkan password"
                placeholderTextColor={ZooColors.abu}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
              />
              <Text style={styles.eyeIcon} onPress={() => setShowPassword(!showPassword)}>
                {showPassword ? '👁️' : '🔒'}
              </Text>
            </View>

            <AnimatedButton
              title={loading ? 'Memuat...' : 'Masuk'}
              onPress={handleLogin}
              color={ZooColors.hijauDaun}
              size="large"
              icon="🔑"
              disabled={loading}
              style={{ marginTop: 20 }}
            />

            <View style={styles.registerLink}>
              <Text style={styles.registerText}>Belum punya akun? </Text>
              <Text style={styles.registerButton} onPress={() => router.push('/auth/register')}>
                Daftar
              </Text>
            </View>
          </View>

          <AnimatedButton
            title="Kembali"
            onPress={() => router.back()}
            color={ZooColors.cokelatKayu}
            size="small"
            variant="outline"
            style={{ marginTop: 20 }}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  title: { fontSize: 36, fontWeight: 'bold', color: ZooColors.hijauDaun, marginTop: 8 },
  subtitle: { fontSize: 16, color: ZooColors.cokelatMuda, marginBottom: 30 },
  form: { width: '100%', maxWidth: 400, backgroundColor: ZooColors.putih, borderRadius: 24, padding: 24, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 12, elevation: 5 },
  label: { fontSize: 14, fontWeight: '600', color: ZooColors.hitam, marginBottom: 6, marginTop: 12 },
  input: { backgroundColor: ZooColors.abuMuda, borderRadius: 12, padding: 14, fontSize: 16, color: ZooColors.hitam, borderWidth: 1, borderColor: ZooColors.hijauCerah },
  passwordContainer: { flexDirection: 'row', alignItems: 'center' },
  eyeIcon: { fontSize: 24, marginLeft: -40, padding: 8 },
  registerLink: { flexDirection: 'row', justifyContent: 'center', marginTop: 16 },
  registerText: { color: ZooColors.abu, fontSize: 14 },
  registerButton: { color: ZooColors.hijauDaun, fontSize: 14, fontWeight: 'bold' },
});
