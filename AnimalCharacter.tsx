import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Animated as RNAnimated, Dimensions } from 'react-native';
import Animated, { useAnimatedStyle, withRepeat, withSequence, withTiming, useSharedValue } from 'react-native-reanimated';

interface AnimalCharacterProps {
  emoji: string;
  name?: string;
  size?: number;
  animated?: boolean;
  animationType?: 'bounce' | 'float' | 'walk' | 'swing';
}

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export function AnimalCharacter({
  emoji,
  name,
  size = 60,
  animated = true,
  animationType = 'float',
}: AnimalCharacterProps) {
  const translateY = useSharedValue(0);
  const translateX = useSharedValue(0);
  const rotate = useSharedValue(0);
  const scaleAnim = useRef(new RNAnimated.Value(1)).current;

  useEffect(() => {
    if (!animated) return;

    switch (animationType) {
      case 'float':
        translateY.value = withRepeat(
          withSequence(
            withTiming(-10, { duration: 1500 }),
            withTiming(0, { duration: 1500 })
          ),
          -1, true
        );
        break;
      case 'bounce':
        translateY.value = withRepeat(
          withSequence(
            withTiming(-20, { duration: 400 }),
            withTiming(0, { duration: 400 })
          ),
          -1, true
        );
        break;
      case 'walk':
        translateX.value = withRepeat(
          withSequence(
            withTiming(30, { duration: 2000 }),
            withTiming(-30, { duration: 2000 })
          ),
          -1, true
        );
        break;
      case 'swing':
        rotate.value = withRepeat(
          withSequence(
            withTiming(0.2, { duration: 1000 }),
            withTiming(-0.2, { duration: 1000 })
          ),
          -1, true
        );
        break;
    }
  }, [animated, animationType]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: translateY.value },
      { translateX: translateX.value },
      { rotate: `${rotate.value}rad` },
    ],
  }));

  return (
    <View style={styles.container}>
      <Animated.View style={animatedStyle}>
        <RNAnimated.View style={{ transform: [{ scale: scaleAnim }] }}>
          <Text style={[styles.emoji, { fontSize: size }]}>{emoji}</Text>
        </RNAnimated.View>
      </Animated.View>
      {name && <Text style={styles.name}>{name}</Text>}
    </View>
  );
}

export function AnimalRow({ animals, size = 40 }: { animals: string[]; size?: number }) {
  return (
    <View style={styles.animalRow}>
      {animals.map((animal, i) => (
        <AnimalCharacter
          key={i}
          emoji={animal}
          size={size}
          animationType={i % 2 === 0 ? 'bounce' : 'float'}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', margin: 4 },
  emoji: { textAlign: 'center' },
  name: { fontSize: 12, color: '#5D4037', marginTop: 4, fontWeight: '600' },
  animalRow: { flexDirection: 'row', justifyContent: 'center', flexWrap: 'wrap', gap: 8 },
});
