import { ActivityIndicator, Pressable, type PressableProps, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radii, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type PrimaryButtonProps = Omit<PressableProps, 'children' | 'style' | 'disabled'> & {
  label: string;
  disabled?: boolean;
  loading?: boolean;
};

export function PrimaryButton({ label, disabled, loading, ...rest }: PrimaryButtonProps) {
  const theme = useTheme();
  const isDisabled = disabled || loading;
  return (
    <Pressable
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: isDisabled
            ? theme.backgroundSelected
            : pressed
              ? theme.primaryPressed
              : theme.primary,
        },
      ]}
      {...rest}
    >
      <View style={styles.content}>
        {loading && <ActivityIndicator color="#ffffff" />}
        <ThemedText style={[styles.label, isDisabled && !loading && { color: theme.textSecondary }]}>
          {label}
        </ThemedText>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: Spacing.three,
    borderRadius: Radii.md,
    alignItems: 'center',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  label: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 15,
  },
});
