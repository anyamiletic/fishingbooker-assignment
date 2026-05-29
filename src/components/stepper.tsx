import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radii, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type StepperProps = {
  value: number;
  min?: number;
  max?: number;
  onChange: (next: number) => void;
};

export function Stepper({ value, min = 0, max = 99, onChange }: StepperProps) {
  const theme = useTheme();
  const canDecrement = value > min;
  const canIncrement = value < max;

  return (
    <View style={styles.row}>
      <Pressable
        accessibilityLabel="Decrease"
        disabled={!canDecrement}
        onPress={() => onChange(value - 1)}
        style={({ pressed }) => [
          styles.button,
          { borderColor: theme.border, opacity: !canDecrement ? 0.35 : pressed ? 0.6 : 1 },
        ]}
      >
        <ThemedText style={styles.symbol}>−</ThemedText>
      </Pressable>
      <ThemedText style={styles.value}>{value}</ThemedText>
      <Pressable
        accessibilityLabel="Increase"
        disabled={!canIncrement}
        onPress={() => onChange(value + 1)}
        style={({ pressed }) => [
          styles.button,
          { borderColor: theme.border, opacity: !canIncrement ? 0.35 : pressed ? 0.6 : 1 },
        ]}
      >
        <ThemedText style={styles.symbol}>+</ThemedText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  button: {
    width: 32,
    height: 32,
    borderRadius: Radii.pill,
    borderWidth: StyleSheet.hairlineWidth,
    alignItems: 'center',
    justifyContent: 'center',
  },
  symbol: {
    fontSize: 18,
    lineHeight: 22,
  },
  value: {
    minWidth: 20,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
  },
});
