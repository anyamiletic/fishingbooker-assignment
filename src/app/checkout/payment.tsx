import { zodResolver } from '@hookform/resolvers/zod';
import { Redirect, useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';

import { Checkbox } from '@/components/checkbox';
import { PrimaryButton } from '@/components/primary-button';
import { ScreenFooter } from '@/components/screen-footer';
import { SectionCard } from '@/components/section-card';
import { Skeleton } from '@/components/skeleton';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { DefaultCharterId, Spacing } from '@/constants/theme';
import {
  depositCents,
  dueNowCents,
  formatMoney,
  totalCents,
} from '@/features/booking/pricing';
import { completeBooking, setCard } from '@/features/booking/slice';
import { BookingSummary } from '@/features/checkout/components/booking-summary';
import { CardForm } from '@/features/checkout/components/card-form';
import { CheckoutSteps, type CheckoutStep } from '@/features/checkout/components/checkout-steps';
import { useSubmitBooking } from '@/features/checkout/hooks';
import { cardSchema, type CardFormValues } from '@/features/checkout/schemas';
import { useCharterPhotos, useTrips } from '@/features/charter/hooks';
import { useTheme } from '@/hooks/use-theme';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export default function CheckoutPayment() {
  const router = useRouter();
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const charterId = useAppSelector((s) => s.booking.draft.charterId);
  const tripId = useAppSelector((s) => s.booking.draft.tripId);
  const date = useAppSelector((s) => s.booking.draft.date);
  const group = useAppSelector((s) => s.booking.draft.group);
  const customer = useAppSelector((s) => s.booking.draft.customer);
  const payment = useAppSelector((s) => s.booking.draft.payment);

  const tripsQuery = useTrips(charterId);
  const photosQuery = useCharterPhotos(charterId);
  const trip = useMemo(
    () => tripsQuery.data?.find((t) => t.id === tripId),
    [tripsQuery.data, tripId],
  );
  const photoUrl = photosQuery.data?.[0]?.url ?? null;

  const submit = useSubmitBooking();

  const [saveCard, setSaveCard] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { isValid },
  } = useForm<CardFormValues>({
    resolver: zodResolver(cardSchema),
    mode: 'onTouched',
    defaultValues: { number: '', holder: '', expiry: '', cvc: '' },
  });

  if (!charterId || !tripId || !date) {
    return <Redirect href={`/charter/${DefaultCharterId}`} />;
  }
  if (!customer) {
    return <Redirect href="/checkout/customer" />;
  }

  const selected: 'full' | 'deposit' = payment ?? 'full';
  const total = trip ? totalCents(trip, group) : 0;
  const deposit = trip ? depositCents(trip, group) : 0;
  const balance = total - deposit;
  const dueNow = trip ? dueNowCents(trip, group, selected) : 0;
  const currency = trip?.currency ?? 'USD';

  const ctaLabel =
    selected === 'full'
      ? `Pay ${formatMoney(total, currency)} · Complete booking`
      : `Pay deposit ${formatMoney(deposit, currency)}`;

  const onStepPress = (step: CheckoutStep) => {
    if (step === 'review') router.dismissTo('/checkout');
    else if (step === 'customer') router.dismissTo('/checkout/customer');
  };

  const onSubmit = handleSubmit((values) => {
    if (!trip) return;
    const normalizedCard = { ...values, number: values.number.replace(/\s/g, '') };
    dispatch(setCard(normalizedCard));
    submit.mutate(
      {
        trip,
        date,
        group,
        customer,
        payment: selected,
        card: normalizedCard,
      },
      {
        onSuccess: (receipt) => {
          dispatch(completeBooking(receipt));
          router.replace('/checkout/confirmation');
        },
      },
    );
  });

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
          <CheckoutSteps active="payment" onStepPress={onStepPress} />
          {trip ? (
            <BookingSummary trip={trip} date={date} group={group} photoUrl={photoUrl}>
              <View style={[styles.divider, { borderColor: theme.border }]} />
              <View style={styles.dueRow}>
                <ThemedText style={styles.dueLabel}>Due now</ThemedText>
                <ThemedText style={styles.dueValue}>{formatMoney(dueNow, currency)}</ThemedText>
              </View>
              {selected === 'deposit' && (
                <ThemedText themeColor="textSecondary" style={styles.balanceHint}>
                  Balance of {formatMoney(balance, currency)} due before the trip.
                </ThemedText>
              )}
            </BookingSummary>
          ) : (
            <Skeleton style={styles.summarySkeleton} />
          )}

          <SectionCard title="Card information">
            <CardForm control={control} />
          </SectionCard>

          <Checkbox
            label="Save card for future use"
            checked={saveCard}
            onChange={setSaveCard}
          />

          {submit.isError && (
            <View style={[styles.errorBox, { borderColor: theme.danger }]}>
              <ThemedText style={[styles.errorTitle, { color: theme.danger }]}>
                Payment failed
              </ThemedText>
              <ThemedText themeColor="textSecondary" style={styles.errorBody}>
                {submit.error instanceof Error
                  ? submit.error.message
                  : 'Something went wrong. Please try again.'}
              </ThemedText>
            </View>
          )}
        </ScrollView>
        <ScreenFooter>
          <ThemedText themeColor="textSecondary" style={styles.legal}>
            By placing your booking, you agree to FishingBooker&apos;s Terms &amp; Conditions.
          </ThemedText>
          <PrimaryButton
            label={ctaLabel}
            disabled={!isValid || !trip}
            loading={submit.isPending}
            onPress={onSubmit}
          />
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
    height: 320,
  },
  divider: {
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  dueRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dueLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
  dueValue: {
    fontSize: 18,
    fontWeight: '700',
  },
  balanceHint: {
    fontSize: 12,
  },
  errorBox: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 12,
    padding: Spacing.three,
    gap: 4,
  },
  errorTitle: {
    fontSize: 14,
    fontWeight: '600',
  },
  errorBody: {
    fontSize: 13,
    lineHeight: 18,
  },
  legal: {
    fontSize: 12,
    lineHeight: 16,
    textAlign: 'center',
    marginBottom: Spacing.two,
  },
});
