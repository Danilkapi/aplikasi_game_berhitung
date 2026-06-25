import React, { useRef } from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle, Animated as RNAnimated } from 'react-native';
import Animated, { useAnimatedStyle, withSpring, withSequence, withTiming, useSharedValue } from 'react-native-reanimated';
import { ZooColors } from '../constants/colors';

interface AnimatedButtonProps {
  title: string;
  onPress: () => void;
  color?: string;
  textColor?: string;
  icon?: string;
  size?: 'small' | 'medium' | 'large';
  variant?: 'solid' | 'outline' | 'glow';
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export function AnimatedButton({
  title,
  onPress,
  color = ZooColors.hijauDaun,
  textColor = ZooColors.putih,
  icon,
  size = 'medium',
  variant = 'solid',
  disabled = false,
  style,
  textStyle,
}: AnimatedButtonProps) {
  const scale = useSharedValue(1);
  const glowOpacity = useSharedValue(0);
  const floatAnim = useRef(new RNAnimated.Value(0)).current;

  React.useEffect(() => {
    RNAnimated.loop(
      RNAnimated.sequence([
        RNAnimated.timing(floatAnim, { toValue: -8, duration: 2000, useNativeDriver: true }),
        RNAnimated.timing(floatAnim, { toValue: 0, duration: 2000, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glowOpacity.value,
  }));

  const handlePress = () => {
    scale.value = withSequence(
      withSpring(0.9, { damping: 10 }),
      withSpring(1.05, { damping: 8 }),
      withSpring(1, { damping: 12 })
    );
    glowOpacity.value = withSequence(
      withTiming(0.4, { duration: 100 }),
      withTiming(0, { duration: 300 })
    );
    onPress();
  };

  const sizeStyles = {
    small: { paddingVertical: 8, paddingHorizontal: 16, borderRadius: 12 },
    medium: { paddingVertical: 14, paddingHorizontal: 28, borderRadius: 16 },
    large: { paddingVertical: 18, paddingHorizontal: 40, borderRadius: 20 },
  };

  const variantStyles = {
    solid: { backgroundColor: color },
    outline: { backgroundColor: 'transparent', borderWidth: 2, borderColor: color },
    glow: {
      backgroundColor: color,
      shadowColor: color,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.5,
      shadowRadius: 12,
      elevation: 8,
    },
  };

  return (
    <Animated.View style={[styles.wrapper, animatedStyle, style]}>
      <RNAnimated.View style={{ transform: [{ translateY: floatAnim }] }}>
        <TouchableOpacity
          onPress={handlePress}
          disabled={disabled}
          activeOpacity={0.8}
          style={[
            styles.button,
            sizeStyles[size],
            variantStyles[variant],
            disabled && styles.disabled,
          ]}
        >
          {icon && <Text style={styles.icon}>{icon}</Text>}
          <Text style={[
            styles.text,
            { color: variant === 'outline' ? color : textColor },
            textStyle,
          ]}>
            {title}
          </Text>
        </TouchableOpacity>
      </RNAnimated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: { alignItems: 'center' },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
  },
  text: {
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: 'Arial Rounded MT Bold',
  },
  icon: { fontSize: 22 },
  disabled: { opacity: 0.5 },
});
