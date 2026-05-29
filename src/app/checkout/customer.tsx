import { zodResolver } from '@hookform/resolvers/zod';
import { Redirect, useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet } from 'react-native';

import { Checkbox } from '@/components/checkbox';
import { PrimaryButton } from '@/components/primary-button';
import { ScreenFooter } from '@/components/screen-footer';
import { SectionCard } from '@/components/section-card';
import { Skeleton } from '@/components/skeleton';
import { TextField } from '@/components/text-field';
import { ThemedView } from '@/components/themed-view';
import { DefaultCharterId, Spacing } from '@/constants/theme';
import { setCustomer } from '@/features/booking/slice';
import { BookingSummary } from '@/features/checkout/components/booking-summary';
import { CheckoutSteps, type CheckoutStep } from '@/features/checkout/components/checkout-steps';
import { customerSchema, type CustomerFormValues } from '@/features/checkout/schemas';
import { useCharterPhotos, useTrips } from '@/features/charter/hooks';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export default function CheckoutCustomer() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const charterId = useAppSelector((s) => s.booking.draft.charterId);
  const tripId = useAppSelector((s) => s.booking.draft.tripId);
  const date = useAppSelector((s) => s.booking.draft.date);
  const group = useAppSelector((s) => s.booking.draft.group);
  const existing = useAppSelector((s) => s.booking.draft.customer);

  const [saveContact, setSaveContact] = useState(false);

  const tripsQuery = useTrips(charterId);
  const photosQuery = useCharterPhotos(charterId);
  const trip = useMemo(
    () => tripsQuery.data?.find((t) => t.id === tripId),
    [tripsQuery.data, tripId],
  );
  const photoUrl = photosQuery.data?.[0]?.url ?? null;

  const {
    control,
    handleSubmit,
    formState: { isValid },
  } = useForm<CustomerFormValues>({
    resolver: zodResolver(customerSchema),
    mode: 'onTouched',
    defaultValues: existing ?? { firstName: '', lastName: '', email: '', phone: '' },
  });

  if (!charterId || !tripId || !date) {
    return <Redirect href={`/charter/${DefaultCharterId}`} />;
  }

  const onSubmit = handleSubmit((values) => {
    dispatch(setCustomer(values));
    router.push('/checkout/payment');
  });

  const onStepPress = (step: CheckoutStep) => {
    if (step === 'review') router.dismissTo('/checkout');
  };

  return (
    <ThemedView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <CheckoutSteps active="customer" onStepPress={onStepPress} />
          {trip ? (
            <BookingSummary trip={trip} date={date} group={group} photoUrl={photoUrl} />
          ) : (
            <Skeleton style={styles.summarySkeleton} />
          )}

          <SectionCard title="Contact information">
            <Controller
              control={control}
              name="firstName"
              render={({ field, fieldState }) => (
                <TextField
                  label="First name"
                  required
                  placeholder="Jane"
                  value={field.value}
                  onChangeText={field.onChange}
                  onBlur={field.onBlur}
                  error={fieldState.error?.message}
                  autoCapitalize="words"
                  textContentType="givenName"
                  autoComplete="given-name"
                  returnKeyType="next"
                />
              )}
            />
            <Controller
              control={control}
              name="lastName"
              render={({ field, fieldState }) => (
                <TextField
                  label="Last name"
                  required
                  placeholder="Doe"
                  value={field.value}
                  onChangeText={field.onChange}
                  onBlur={field.onBlur}
                  error={fieldState.error?.message}
                  autoCapitalize="words"
                  textContentType="familyName"
                  autoComplete="family-name"
                  returnKeyType="next"
                />
              )}
            />
            <Controller
              control={control}
              name="email"
              render={({ field, fieldState }) => (
                <TextField
                  label="Email"
                  required
                  placeholder="you@example.com"
                  value={field.value}
                  onChangeText={field.onChange}
                  onBlur={field.onBlur}
                  error={fieldState.error?.message}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  textContentType="emailAddress"
                  autoComplete="email"
                  returnKeyType="next"
                />
              )}
            />
            <Controller
              control={control}
              name="phone"
              render={({ field, fieldState }) => (
                <TextField
                  label="Phone number"
                  required
                  placeholder="+1 555 123 4567"
                  value={field.value}
                  onChangeText={field.onChange}
                  onBlur={field.onBlur}
                  error={fieldState.error?.message}
                  keyboardType="phone-pad"
                  textContentType="telephoneNumber"
                  autoComplete="tel"
                  returnKeyType="done"
                  helper="So the captain can reach you if plans change"
                />
              )}
            />
          </SectionCard>

          <Checkbox
            label="Save contact information by creating account"
            checked={saveContact}
            onChange={setSaveContact}
          />
        </ScrollView>
        <ScreenFooter>
          <PrimaryButton label="Continue" disabled={!isValid} onPress={onSubmit} />
        </ScreenFooter>
      </KeyboardAvoidingView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: {
    padding: Spacing.four,
    gap: Spacing.three,
  },
  summarySkeleton: {
    height: 280,
  },
});
