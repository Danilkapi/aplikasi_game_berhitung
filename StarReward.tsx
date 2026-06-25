import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle, withRepeat, withSequence, withTiming, withDelay, useSharedValue } from 'react-native-reanimated';
import { ZooColors } from '../constants/colors';

interface StarRewardProps {
  count: number;
  maxStars?: number;
  size?: number;
  animated?: boolean;
}

export function StarReward({ count, maxStars = 3, size = 30, animated = true }: StarRewardProps) {
  return (
    <View style={styles.container}>
      {Array.from({ length: maxStars }, (_, i) => (
        <StarItem
          key={i}
          filled={i < count}
          size={size}
          delay={i * 200}
          animated={animated}
        />
      ))}
    </View>
  );
}

function StarItem({ filled, size, delay, animated }: {
  filled: boolean;
  size: number;
  delay: number;
  animated: boolean;
}) {
  const scale = useSharedValue(0);
  const rotate = useSharedValue(0);
  const opacity = useSharedValue(0);

  useEffect(() => {
    if (!animated || !filled) {
      scale.value = 1;
      opacity.value = 1;
      return;
    }
    scale.value = withDelay(delay, withSequence(
      withTiming(1.4, { duration: 300 }),
      withTiming(1, { duration: 200 })
    ));
    rotate.value = withDelay(delay, withSequence(
      withTiming(0.3, { duration: 200 }),
      withTiming(0, { duration: 200 })
    ));
    opacity.value = withDelay(delay, withTiming(1, { duration: 300 }));
  }, [filled, delay]);

  const starStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }, { rotate: `${rotate.value}rad` }],
    opacity: opacity.value,
  }));

  return (
    <Animated.View style={starStyle}>
      <Text style={[styles.star, { fontSize: size }]}>
        {filled ? '⭐' : '☆'}
      </Text>
    </Animated.View>
  );
}

export function XPAnimation({ xp, visible }: { xp: number; visible: boolean }) {
  const translateY = useSharedValue(0);
  const opacity = useSharedValue(0);

  useEffect(() => {
    if (visible) {
      translateY.value = withSequence(
        withTiming(-50, { duration: 1000 }),
        withTiming(0, { duration: 500 })
      );
      opacity.value = withSequence(
        withTiming(1, { duration: 300 }),
        withDelay(800, withTiming(0, { duration: 400 }))
      );
    }
  }, [visible]);

  const style = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
    opacity: opacity.value,
  }));

  if (!visible) return null;

  return (
    <Animated.View style={[styles.xpContainer, style]}>
      <Text style={styles.xpText}>+{xp} XP</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', justifyContent: 'center', gap: 4 },
  star: { textShadowColor: ZooColors.emas, textShadowOffset: { width: 0, height: 0 }, textShadowRadius: 8 },
  xpContainer: { position: 'absolute', alignItems: 'center' },
  xpText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: ZooColors.kuningCerah,
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
});
