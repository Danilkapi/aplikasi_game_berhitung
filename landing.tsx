import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated as RNAnimated, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { ZooColors } from '../src/constants/colors';
import { AnimatedButton, AnimalCharacter, FloatingCloud, FloatingButterflies, FloatingBirds } from '../src/components';

const { width, height } = Dimensions.get('window');

export default function LandingPage() {
  const fadeIn = useRef(new RNAnimated.Value(0)).current;
  const slideUp = useRef(new RNAnimated.Value(50)).current;
  const floatAnim = useRef(new RNAnimated.Value(0)).current;

  useEffect(() => {
    RNAnimated.parallel([
      RNAnimated.timing(fadeIn, { toValue: 1, duration: 1500, useNativeDriver: true }),
      RNAnimated.spring(slideUp, { toValue: 0, friction: 6, useNativeDriver: true }),
    ]).start();

    RNAnimated.loop(
      RNAnimated.sequence([
        RNAnimated.timing(floatAnim, { toValue: -20, duration: 2000, useNativeDriver: true }),
        RNAnimated.timing(floatAnim, { toValue: 0, duration: 2000, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  return (
    <LinearGradient
      colors={[ZooColors.biruLangit, ZooColors.biruCerah, ZooColors.putih, ZooColors.hijauCerah]}
      locations={[0, 0.3, 0.6, 1]}
      style={styles.container}
    >
      <StatusBar hidden />
      <FloatingButterflies />
      <FloatingBirds />
      <FloatingCloud emoji="☁️" delay={0} startX={-80} size={50} />
      <FloatingCloud emoji="☁️" delay={3000} startX={-50} size={40} />

      <View style={styles.sun} />
      <View style={styles.ground} />

      <View style={styles.animalRow1}>
        <AnimalCharacter emoji="🦁" name="Singa" size={50} animationType="walk" />
        <AnimalCharacter emoji="🐘" name="Gajah" size={55} animationType="float" />
        <AnimalCharacter emoji="🦒" name="Jerapah" size={60} animationType="swing" />
      </View>

      <View style={styles.animalRow2}>
        <AnimalCharacter emoji="🐒" name="Monyet" size={40} animationType="bounce" />
        <AnimalCharacter emoji="🐼" name="Panda" size={45} animationType="float" />
        <AnimalCharacter emoji="🐯" name="Harimau" size={50} animationType="walk" />
      </View>

      <RNAnimated.View style={[styles.content, { opacity: fadeIn, transform: [{ translateY: slideUp }] }]}>
        <RNAnimated.View style={{ transform: [{ translateY: floatAnim }] }}>
          <Text style={styles.title}>ZooMath</Text>
        </RNAnimated.View>
        <Text style={styles.subtitle}>Belajar Berhitung di Kebun Binatang</Text>
        <Text style={styles.description}>
          Ayo belajar berhitung bersama hewan-hewan lucu!{'\n'}
          Penjumlahan, Pengurangan, Perkalian, dan Pembagian{'\n'}
          dengan AI yang menyesuaikan kemampuanmu!
        </Text>
        <View style={styles.features}>
          <Text style={styles.featureItem}>🎮 15+ Game Edukasi</Text>
          <Text style={styles.featureItem}>🤖 AI Adaptive Learning</Text>
          <Text style={styles.featureItem}>🏆 Reward & Leaderboard</Text>
        </View>
        <View style={styles.buttonContainer}>
          <AnimatedButton
            title="Mulai Belajar"
            onPress={() => router.push('/auth/login')}
            color={ZooColors.kuningCerah}
            textColor={ZooColors.cokelatKayu}
            size="large"
            variant="glow"
            icon="🚀"
          />
          <View style={styles.secondaryButtons}>
            <AnimatedButton
              title="Login"
              onPress={() => router.push('/auth/login')}
              color={ZooColors.hijauDaun}
              size="medium"
            />
            <AnimatedButton
              title="Daftar"
              onPress={() => router.push('/auth/register')}
              color={ZooColors.jingga}
              size="medium"
            />
          </View>
        </View>
      </RNAnimated.View>

      <Text style={styles.grassDecoration}>🌿🌱🌿🌱🌿🌱🌿🌱🌿🌱</Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  sun: {
    position: 'absolute', top: 30, right: 30,
    width: 70, height: 70, borderRadius: 35,
    backgroundColor: ZooColors.kuningCerah,
    shadowColor: ZooColors.kuningCerah,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8, shadowRadius: 30,
    elevation: 8,
  },
  ground: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    height: height * 0.12,
    backgroundColor: ZooColors.hijauMuda,
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,
  },
  animalRow1: {
    position: 'absolute', top: 60,
    flexDirection: 'row', justifyContent: 'space-around',
    left: 0, right: 0,
  },
  animalRow2: {
    position: 'absolute', top: 130,
    flexDirection: 'row', justifyContent: 'center', gap: 20,
    left: 0, right: 0,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 250,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 52,
    fontWeight: 'bold',
    color: ZooColors.hijauDaun,
    textShadowColor: 'rgba(0,0,0,0.1)',
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 8,
    fontFamily: 'Arial Rounded MT Bold',
  },
  subtitle: {
    fontSize: 20,
    color: ZooColors.cokelatKayu,
    marginTop: 8,
    fontWeight: '600',
    textAlign: 'center',
  },
  description: {
    fontSize: 14,
    color: ZooColors.cokelatMuda,
    textAlign: 'center',
    marginTop: 16,
    lineHeight: 22,
  },
  features: {
    marginTop: 20,
    gap: 8,
  },
  featureItem: {
    fontSize: 16,
    color: ZooColors.hijauDaun,
    fontWeight: '600',
  },
  buttonContainer: {
    marginTop: 30,
    gap: 16,
    alignItems: 'center',
  },
  secondaryButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  grassDecoration: {
    position: 'absolute', bottom: 0,
    fontSize: 20,
    letterSpacing: 4,
    textAlign: 'center',
    width: '100%',
  },
});
