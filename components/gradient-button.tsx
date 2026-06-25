import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleSheet, Text } from 'react-native';

type GradientButtonProps = {
  label: string;
  onPress: () => void;
  /**
   * 'primary'  -> "现在开始!" (full-opacity gradient)
   * 'secondary'-> "预约任务" (translucent gradient)
   */
  variant?: 'primary' | 'secondary';
};

// Gradients lifted directly from the Figma frame (linear-gradient, 270deg ->
// rendered right-to-left via start/end). Colors + stops preserved exactly.
const GRADIENTS = {
  primary: {
    colors: ['rgb(252,208,208)', 'rgb(187,239,228)', 'rgb(204,169,197)', 'rgba(165,129,193,0.82)'],
    locations: [0.149, 0.486, 0.798, 1],
  },
  secondary: {
    colors: [
      'rgba(165,129,193,0.443)',
      'rgba(252,208,208,0.54)',
      'rgba(187,239,228,0.54)',
      'rgba(204,169,197,0.54)',
    ],
    locations: [0, 0.303, 0.611, 0.856],
  },
} as const;

export function GradientButton({ label, onPress, variant = 'primary' }: GradientButtonProps) {
  const g = GRADIENTS[variant];

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.pressable, pressed && styles.pressed]}>
      <LinearGradient
        colors={g.colors as unknown as readonly [string, string, ...string[]]}
        locations={g.locations as unknown as readonly [number, number, ...number[]]}
        start={{ x: 1, y: 0 }}
        end={{ x: 0, y: 0 }}
        style={styles.gradient}>
        <Text style={styles.label}>{label}</Text>
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressable: {
    flex: 1,
    borderRadius: 15,
  },
  pressed: {
    opacity: 0.85,
  },
  gradient: {
    height: 52,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  label: {
    fontSize: 20,
    color: '#000',
    letterSpacing: -0.4,
    fontWeight: '400',
  },
});
