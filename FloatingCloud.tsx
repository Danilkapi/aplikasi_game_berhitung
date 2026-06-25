import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import Animated, { useAnimatedStyle, withRepeat, withSequence, withTiming, useSharedValue } from 'react-native-reanimated';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface FloatingCloudProps {
  emoji?: string;
  delay?: number;
  duration?: number;
  startX?: number;
  size?: number;
}

export function FloatingCloud({
  emoji = '☁️',
  delay = 0,
  duration = 8000,
  startX = -100,
  size = 40,
}: FloatingCloudProps) {
  const translateX = useSharedValue(startX);
  const translateY = useSharedValue(0);
  const scale = useSharedValue(1);
  const opacity = useSharedValue(0.6);

  useEffect(() => {
    translateX.value = withRepeat(
      withSequence(
        withTiming(SCREEN_WIDTH + 100, { duration })
      ),
      -1, false
    );
    translateY.value = withRepeat(
      withSequence(
        withTiming(15, { duration: 3000 }),
        withTiming(-15, { duration: 3000 })
      ),
      -1, true
    );
  }, []);

  const style = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { scale: scale.value },
    ],
    opacity: opacity.value,
  }));

  return (
    <Animated.View style={[styles.cloud, style]}>
      <Text style={[styles.emoji, { fontSize: size }]}>{emoji}</Text>
    </Animated.View>
  );
}

export function FloatingButterflies() {
  const butterflies = [
    { emoji: '🦋', startX: 50, delay: 0, size: 30 },
    { emoji: '🦋', startX: SCREEN_WIDTH - 100, delay: 2000, size: 24 },
    { emoji: '🦋', startX: SCREEN_WIDTH / 2, delay: 4000, size: 28 },
  ];

  return (
    <View style={styles.container} pointerEvents="none">
      {butterflies.map((b, i) => (
        <FloatingCloud key={i} {...b} duration={10000 + i * 2000} />
      ))}
    </View>
  );
}

export function FloatingBirds() {
  const birds = [
    { emoji: '🐦', startX: 30, delay: 0, size: 28 },
    { emoji: '🐦', startX: SCREEN_WIDTH / 2, delay: 1500, size: 24 },
  ];

  return (
    <View style={styles.container} pointerEvents="none">
      {birds.map((b, i) => (
        <FloatingCloud key={i} {...b} duration={7000 + i * 1000} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { ...StyleSheet.absoluteFillObject, zIndex: 1 },
  cloud: { position: 'absolute', top: 20 },
  emoji: { textShadowColor: 'rgba(0,0,0,0.1)', textShadowOffset: { width: 0, height: 2 }, textShadowRadius: 4 },
});
