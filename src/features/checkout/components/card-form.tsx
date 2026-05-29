import { Image } from 'expo-image';
import { Controller, type Control } from 'react-hook-form';
import { StyleSheet, View } from 'react-native';

import { TextField } from '@/components/text-field';
import { Spacing } from '@/constants/theme';

import type { CardFormValues } from '../schemas';

function formatCardNumber(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 19);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
}

function formatExpiry(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 4);
  if (digits.length < 3) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

function digitsOnly(value: string, max: number): string {
  return value.replace(/\D/g, '').slice(0, max);
}

type CardFormProps = {
  control: Control<CardFormValues>;
};

export function CardForm({ control }: CardFormProps) {
  return (
    <View style={styles.container}>
      <Controller
        control={control}
        name="number"
        render={({ field, fieldState }) => (
          <TextField
            label="Card number"
            required
            placeholder="1234 5678 9012 3456"
            value={field.value}
            onChangeText={(text) => field.onChange(formatCardNumber(text))}
            onBlur={field.onBlur}
            error={fieldState.error?.message}
            keyboardType="number-pad"
            textContentType="creditCardNumber"
            autoComplete="cc-number"
            inputMode="numeric"
            maxLength={23}
            rightAccessory={
              <Image
                source={require('@/assets/images/cards_accepted.png')}
                style={styles.cardsAccepted}
                contentFit="contain"
              />
            }
          />
        )}
      />
      <Controller
        control={control}
        name="holder"
        render={({ field, fieldState }) => (
          <TextField
            label="Cardholder name"
            required
            placeholder="As shown on the card"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={fieldState.error?.message}
            autoCapitalize="words"
            autoComplete="cc-name"
            textContentType="name"
          />
        )}
      />
      <View style={styles.row}>
        <View style={styles.cell}>
          <Controller
            control={control}
            name="expiry"
            render={({ field, fieldState }) => (
              <TextField
                label="Expiry"
                required
                placeholder="MM/YY"
                value={field.value}
                onChangeText={(text) => field.onChange(formatExpiry(text))}
                onBlur={field.onBlur}
                error={fieldState.error?.message}
                keyboardType="number-pad"
                autoComplete="cc-exp"
                maxLength={5}
              />
            )}
          />
        </View>
        <View style={styles.cell}>
          <Controller
            control={control}
            name="cvc"
            render={({ field, fieldState }) => (
              <TextField
                label="CVC"
                required
                placeholder="123"
                value={field.value}
                onChangeText={(text) => field.onChange(digitsOnly(text, 4))}
                onBlur={field.onBlur}
                error={fieldState.error?.message}
                keyboardType="number-pad"
                autoComplete="cc-csc"
                secureTextEntry
                maxLength={4}
              />
            )}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.three,
  },
  row: {
    flexDirection: 'row',
    gap: Spacing.three,
  },
  cell: {
    flex: 1,
  },
  cardsAccepted: {
    height: 20,
    width: 96,
  },
});
