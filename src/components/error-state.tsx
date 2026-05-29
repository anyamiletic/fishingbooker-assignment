import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radii, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type ErrorStateProps = {
  title?: string;
  message?: string;
  onRetry: () => void;
  compact?: boolean;
};

export function ErrorState({
  title = "Couldn't load",
  message = 'Check your connection and try again.',
  onRetry,
  compact = false,
}: ErrorStateProps) {
  const theme = useTheme();
  return (
    <View style={[styles.container, compact && styles.compact]}>
      <ThemedText style={styles.title}>{title}</ThemedText>
      <ThemedText themeColor="textSecondary" style={styles.message}>
        {message}
      </ThemedText>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Retry"
        onPress={onRetry}
        style={({ pressed }) => [
          styles.button,
          { borderColor: theme.primary, opacity: pressed ? 0.6 : 1 },
        ]}
      >
        <ThemedText style={[styles.buttonLabel, { color: theme.primary }]}>Retry</ThemedText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.four,
    gap: Spacing.two,
  },
  compact: {
    padding: Spacing.three,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
  },
  message: {
    fontSize: 14,
    textAlign: 'center',
  },
  button: {
    marginTop: Spacing.two,
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
    borderRadius: Radii.md,
    borderWidth: 1.5,
  },
  buttonLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
});
