import React, { useEffect } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import Animated, { useAnimatedStyle, withSpring, useSharedValue } from 'react-native-reanimated';
import { ZooColors } from '../constants/colors';

interface ProgressBarProps {
  progress: number;
  height?: number;
  color?: string;
  backgroundColor?: string;
  showLabel?: boolean;
  label?: string;
}

export function ProgressBar({
  progress,
  height = 14,
  color = ZooColors.hijauMuda,
  backgroundColor = ZooColors.hijauCerah,
  showLabel = false,
  label,
}: ProgressBarProps) {
  const animProgress = useSharedValue(0);

  useEffect(() => {
    animProgress.value = withSpring(progress / 100, { damping: 15 });
  }, [progress]);

  const animatedStyle = useAnimatedStyle(() => ({
    width: `${animProgress.value * 100}%` as any,
  }));

  return (
    <View style={styles.container}>
      {showLabel && label && (
        <Text style={styles.label}>{label}</Text>
      )}
      <View style={[styles.bar, { height, backgroundColor, borderRadius: height / 2 }]}>
        <Animated.View
          style={[
            styles.fill,
            {
              height,
              backgroundColor: color,
              borderRadius: height / 2,
            },
            animatedStyle,
          ]}
        />
      </View>
      {showLabel && (
        <Text style={styles.percentage}>{Math.round(progress)}%</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  bar: { flex: 1, overflow: 'hidden' },
  fill: { position: 'absolute', left: 0, top: 0, bottom: 0 },
  label: { fontSize: 12, color: ZooColors.hitam, fontWeight: '600', minWidth: 60 },
  percentage: { fontSize: 12, color: ZooColors.hitam, fontWeight: '600', minWidth: 35, textAlign: 'right' },
});
