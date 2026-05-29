import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radii, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type PaymentOptionCardProps = {
  title: string;
  subtitle: string;
  detail?: string;
  selected: boolean;
  onPress: () => void;
};

export function PaymentOptionCard({
  title,
  subtitle,
  detail,
  selected,
  onPress,
}: PaymentOptionCardProps) {
  const theme = useTheme();
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        {
          borderColor: selected ? theme.primary : theme.border,
          borderWidth: selected ? 2 : StyleSheet.hairlineWidth,
          backgroundColor: theme.background,
          opacity: pressed ? 0.85 : 1,
        },
      ]}
    >
      <View style={styles.content}>
        <View style={styles.text}>
          <ThemedText style={styles.title}>{title}</ThemedText>
          {detail && (
            <ThemedText themeColor="textSecondary" style={styles.detail}>
              {detail}
            </ThemedText>
          )}
        </View>
        <ThemedText style={styles.subtitle}>{subtitle}</ThemedText>
        <View style={[styles.radio, { borderColor: selected ? theme.primary : theme.border }]}>
          {selected && <View style={[styles.radioDot, { backgroundColor: theme.primary }]} />}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: Radii.lg,
    padding: Spacing.three,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  text: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  detail: {
    fontSize: 12,
    marginTop: 2,
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
});
