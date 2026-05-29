import { StyleSheet, View, type ViewProps } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radii, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type SectionCardProps = ViewProps & {
  title?: string;
};

export function SectionCard({ title, style, children, ...rest }: SectionCardProps) {
  const theme = useTheme();
  return (
    <View
      style={[styles.card, { borderColor: theme.border, backgroundColor: theme.background }, style]}
      {...rest}
    >
      {title && (
        <ThemedText accessibilityRole="header" style={styles.title}>
          {title}
        </ThemedText>
      )}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: Radii.lg,
    padding: Spacing.three,
    gap: Spacing.three,
    overflow: 'hidden',
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
  },
});
