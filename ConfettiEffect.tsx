import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import Animated, { useAnimatedStyle, withRepeat, withSequence, withTiming, useSharedValue, withDelay } from 'react-native-reanimated';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

const CONFETTI_COLORS = ['#FFD600', '#F44336', '#4FC3F7', '#66BB6A', '#E91E63', '#FF6D00', '#9C27B0'];
const CONFETTI_EMOJIS = ['⭐', '🎉', '🎊', '✨', '🌟', '💫', '🎈', '🏆'];

interface ConfettiPiece {
  id: number;
  x: number;
  delay: number;
  emoji: string;
  duration: number;
}

export function ConfettiEffect({ visible }: { visible: boolean }) {
  const [pieces, setPieces] = useState<ConfettiPiece[]>([]);

  useEffect(() => {
    if (visible) {
      const newPieces: ConfettiPiece[] = Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: Math.random() * SCREEN_WIDTH,
        delay: Math.random() * 1000,
        emoji: CONFETTI_EMOJIS[i % CONFETTI_EMOJIS.length],
        duration: 2000 + Math.random() * 2000,
      }));
      setPieces(newPieces);
    } else {
      setPieces([]);
    }
  }, [visible]);

  return (
    <View style={styles.container} pointerEvents="none">
      {pieces.map((piece) => (
        <ConfettiPieceItem key={piece.id} piece={piece} />
      ))}
    </View>
  );
}

function ConfettiPieceItem({ piece }: { piece: ConfettiPiece }) {
  const translateY = useSharedValue(-50);
  const translateX = useSharedValue(0);
  const rotate = useSharedValue(0);
  const opacity = useSharedValue(1);
  const scale = useSharedValue(0);

  useEffect(() => {
    translateY.value = withDelay(piece.delay, withTiming(SCREEN_HEIGHT + 50, { duration: piece.duration }));
    translateX.value = withDelay(piece.delay, withSequence(
      withTiming(Math.random() * 100 - 50, { duration: piece.duration / 2 }),
      withTiming(Math.random() * 100 - 50, { duration: piece.duration / 2 })
    ));
    rotate.value = withDelay(piece.delay, withRepeat(
      withSequence(
        withTiming(Math.PI * 2, { duration: 800 }),
        withTiming(0, { duration: 800 })
      ),
      -1
    ));
    opacity.value = withDelay(piece.delay, withTiming(0.8, { duration: 300 }));
    scale.value = withDelay(piece.delay, withSequence(
      withTiming(1.2, { duration: 200 }),
      withTiming(1, { duration: 200 })
    ));
  }, []);

  const style = useAnimatedStyle(() => ({
    transform: [
      { translateY: translateY.value },
      { translateX: translateX.value },
      { rotate: `${rotate.value}rad` },
      { scale: scale.value },
    ],
    opacity: opacity.value,
  }));

  return (
    <Animated.View style={[styles.piece, { left: piece.x }, style]}>
      <Text style={styles.emoji}>{piece.emoji}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: { ...StyleSheet.absoluteFillObject, zIndex: 1000 },
  piece: { position: 'absolute', top: 0 },
  emoji: { fontSize: 24 },
});
