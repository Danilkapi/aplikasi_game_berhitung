import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated as RNAnimated, Dimensions } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { ZooColors } from '../src/constants/colors';
import { ANIMALS } from '../src/constants/animals';

const { width, height } = Dimensions.get('window');

export default function SplashScreen() {
  const fadeAnim = useRef(new RNAnimated.Value(0)).current;
  const scaleAnim = useRef(new RNAnimated.Value(0.3)).current;
  const rotateAnim = useRef(new RNAnimated.Value(0)).current;
  const bounceAnim = useRef(new RNAnimated.Value(0)).current;
  const animalPos = useRef(new RNAnimated.Value(0)).current;

  useEffect(() => {
    RNAnimated.parallel([
      RNAnimated.timing(fadeAnim, { toValue: 1, duration: 1500, useNativeDriver: true }),
      RNAnimated.spring(scaleAnim, { toValue: 1, friction: 4, useNativeDriver: true }),
      RNAnimated.loop(
        RNAnimated.sequence([
          RNAnimated.timing(bounceAnim, { toValue: -15, duration: 800, useNativeDriver: true }),
          RNAnimated.timing(bounceAnim, { toValue: 0, duration: 800, useNativeDriver: true }),
        ])
      ),
      RNAnimated.loop(
        RNAnimated.sequence([
          RNAnimated.timing(rotateAnim, { toValue: 1, duration: 3000, useNativeDriver: true }),
          RNAnimated.timing(rotateAnim, { toValue: 0, duration: 3000, useNativeDriver: true }),
        ])
      ),
      RNAnimated.loop(
        RNAnimated.sequence([
          RNAnimated.timing(animalPos, { toValue: width, duration: 12000, useNativeDriver: true }),
          RNAnimated.timing(animalPos, { toValue: -50, duration: 0, useNativeDriver: true }),
        ])
      ),
    ]).start();

    setTimeout(() => {
      router.replace('/landing');
    }, 3500);
  }, []);

  const rotateInterpolation = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <LinearGradient
      colors={[ZooColors.biruLangit, ZooColors.hijauCerah, ZooColors.hijauMuda]}
      style={styles.container}
    >
      <StatusBar hidden />
      <RNAnimated.View style={[styles.logoContainer, { opacity: fadeAnim }]}>
        <RNAnimated.Text style={[styles.logoEmoji, { transform: [{ scale: scaleAnim }, { rotate: rotateInterpolation }] }]}>
          🦁
        </RNAnimated.Text>
        <RNAnimated.View style={{ transform: [{ translateY: bounceAnim }] }}>
          <Text style={styles.title}>ZooMath</Text>
          <Text style={styles.subtitle}>Belajar Berhitung di Kebun Binatang</Text>
        </RNAnimated.View>
      </RNAnimated.View>

      <RNAnimated.View style={[styles.animalRow, { transform: [{ translateX: animalPos }] }]}>
        <Text style={styles.animalWalk}>🦁 🐘 🦒 🦓 🐒 🐼 🐯 🐰</Text>
      </RNAnimated.View>

      <RNAnimated.View style={[styles.decoration, { opacity: fadeAnim }]}>
        <Text style={styles.cloud1}>☁️</Text>
        <Text style={styles.cloud2}>☁️</Text>
        <Text style={styles.sun}>☀️</Text>
        <Text style={styles.tree1}>🌳</Text>
        <Text style={styles.tree2}>🌴</Text>
      </RNAnimated.View>

      <RNAnimated.Text style={[styles.loadingText, { opacity: fadeAnim }]}>
        Loading...
      </RNAnimated.Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  logoContainer: { alignItems: 'center', zIndex: 10 },
  logoEmoji: { fontSize: 100, marginBottom: 16 },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    color: ZooColors.putih,
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 8,
    fontFamily: 'Arial Rounded MT Bold',
  },
  subtitle: {
    fontSize: 18,
    color: ZooColors.putih,
    textAlign: 'center',
    marginTop: 8,
    textShadowColor: 'rgba(0,0,0,0.2)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  animalRow: { position: 'absolute', bottom: 100 },
  animalWalk: { fontSize: 40 },
  decoration: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  cloud1: { position: 'absolute', top: 50, left: 30, fontSize: 50, opacity: 0.7 },
  cloud2: { position: 'absolute', top: 80, right: 40, fontSize: 60, opacity: 0.6 },
  sun: { position: 'absolute', top: 20, right: 30, fontSize: 70 },
  tree1: { position: 'absolute', bottom: 40, left: 20, fontSize: 80 },
  tree2: { position: 'absolute', bottom: 50, right: 20, fontSize: 70 },
  loadingText: {
    position: 'absolute',
    bottom: 40,
    color: ZooColors.putih,
    fontSize: 16,
    opacity: 0.7,
  },
});
