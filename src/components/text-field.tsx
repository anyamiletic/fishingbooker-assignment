import { forwardRef, type ReactNode } from 'react';
import { StyleSheet, TextInput, type TextInputProps, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radii, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type TextFieldProps = Omit<TextInputProps, 'style'> & {
  label: string;
  error?: string;
  helper?: string;
  required?: boolean;
  rightAccessory?: ReactNode;
};

export const TextField = forwardRef<TextInput, TextFieldProps>(function TextField(
  { label, error, helper, required, rightAccessory, ...input },
  ref,
) {
  const theme = useTheme();
  const hasError = Boolean(error);
  return (
    <View style={styles.container}>
      <ThemedText themeColor="textSecondary" style={styles.label}>
        {label}
        {required ? (
          <ThemedText style={[styles.required, { color: theme.danger }]}> *</ThemedText>
        ) : null}
      </ThemedText>
      <View
        style={[
          styles.inputBox,
          {
            borderColor: hasError ? theme.danger : theme.border,
            backgroundColor: theme.background,
          },
        ]}
      >
        <TextInput
          ref={ref}
          placeholderTextColor={theme.textSecondary}
          style={[styles.input, { color: theme.text }]}
          {...input}
        />
        {rightAccessory ? <View style={styles.rightAccessory}>{rightAccessory}</View> : null}
      </View>
      {hasError ? (
        <ThemedText style={[styles.message, { color: theme.danger }]}>{error}</ThemedText>
      ) : helper ? (
        <ThemedText themeColor="textSecondary" style={styles.message}>
          {helper}
        </ThemedText>
      ) : null}
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    gap: 6,
  },
  label: {
    fontSize: 13,
    fontWeight: '500',
  },
  required: {
    fontSize: 13,
    fontWeight: '500',
  },
  inputBox: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: Radii.md,
    paddingHorizontal: Spacing.three,
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 48,
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingVertical: Spacing.two + 2,
  },
  rightAccessory: {
    paddingLeft: Spacing.two,
  },
  message: {
    fontSize: 12,
    lineHeight: 16,
  },
});
