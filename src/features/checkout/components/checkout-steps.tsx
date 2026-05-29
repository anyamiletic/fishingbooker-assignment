import { Fragment } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type CheckoutStep = 'review' | 'customer' | 'payment';

const STEPS: { id: CheckoutStep; label: string }[] = [
  { id: 'review', label: 'Booking' },
  { id: 'customer', label: 'Contact' },
  { id: 'payment', label: 'Payment' },
];

const DOT_SIZE = 22;

type CheckoutStepsProps = {
  active: CheckoutStep;
  onStepPress?: (step: CheckoutStep) => void;
};

export function CheckoutSteps({ active, onStepPress }: CheckoutStepsProps) {
  const theme = useTheme();
  const activeIndex = STEPS.findIndex((s) => s.id === active);

  return (
    <View style={styles.row}>
      {STEPS.map((step, i) => {
        const isDone = i < activeIndex;
        const isActive = i === activeIndex;
        const filled = isDone || isActive;
        const clickable = isDone && Boolean(onStepPress);

        const cell = (
          <View style={styles.stepCell}>
            <View
              style={[
                styles.dot,
                {
                  backgroundColor: filled ? theme.primary : 'transparent',
                  borderColor: filled ? theme.primary : theme.border,
                },
              ]}
            >
              <ThemedText
                style={[styles.number, { color: filled ? '#ffffff' : theme.textSecondary }]}
              >
                {isDone ? '✓' : i + 1}
              </ThemedText>
            </View>
            <ThemedText
              style={[
                styles.label,
                {
                  color: isActive ? theme.text : theme.textSecondary,
                  fontWeight: isActive ? '600' : '500',
                },
              ]}
            >
              {step.label}
            </ThemedText>
          </View>
        );

        return (
          <Fragment key={step.id}>
            {clickable ? (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`Back to ${step.label}`}
                onPress={() => onStepPress?.(step.id)}
                hitSlop={8}
                style={({ pressed }) => (pressed ? styles.pressed : null)}
              >
                {cell}
              </Pressable>
            ) : (
              cell
            )}
            {i < STEPS.length - 1 && (
              <View
                style={[
                  styles.connector,
                  { backgroundColor: isDone ? theme.primary : theme.border },
                ]}
              />
            )}
          </Fragment>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  stepCell: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    width: DOT_SIZE,
    height: DOT_SIZE,
    borderRadius: DOT_SIZE / 2,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  number: {
    fontSize: 11,
    lineHeight: 14,
    fontWeight: '700',
  },
  label: {
    fontSize: 13,
  },
  connector: {
    flex: 1,
    height: 1.5,
  },
  pressed: {
    opacity: 0.6,
  },
});
