import { Redirect, useRouter } from 'expo-router';
import { useEffect, useMemo } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { PrimaryButton } from '@/components/primary-button';
import { ScreenFooter } from '@/components/screen-footer';
import { Skeleton } from '@/components/skeleton';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { DefaultCharterId, Spacing } from '@/constants/theme';
import { DEPOSIT_RATIO, depositCents, formatMoney, totalCents } from '@/features/booking/pricing';
import { setPayment } from '@/features/booking/slice';
import { BookingSummary } from '@/features/checkout/components/booking-summary';
import { CheckoutSteps } from '@/features/checkout/components/checkout-steps';
import { PaymentOptionCard } from '@/features/checkout/components/payment-option-card';
import { useCharterPhotos, useTrips } from '@/features/charter/hooks';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export default function CheckoutReview() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const charterId = useAppSelector((s) => s.booking.draft.charterId);
  const tripId = useAppSelector((s) => s.booking.draft.tripId);
  const date = useAppSelector((s) => s.booking.draft.date);
  const group = useAppSelector((s) => s.booking.draft.group);
  const payment = useAppSelector((s) => s.booking.draft.payment);

  const tripsQuery = useTrips(charterId);
  const photosQuery = useCharterPhotos(charterId);
  const trip = useMemo(
    () => tripsQuery.data?.find((t) => t.id === tripId),
    [tripsQuery.data, tripId],
  );
  const photoUrl = photosQuery.data?.[0]?.url ?? null;

  useEffect(() => {
    if (!payment) dispatch(setPayment('deposit'));
  }, [payment, dispatch]);

  if (!charterId || !tripId || !date) {
    return <Redirect href={`/charter/${DefaultCharterId}`} />;
  }

  const selected: 'full' | 'deposit' = payment ?? 'full';
  const total = trip ? totalCents(trip, group) : 0;
  const deposit = trip ? depositCents(trip, group) : 0;
  const balance = total - deposit;
  const currency = trip?.currency ?? 'USD';
  const depositPct = Math.round(DEPOSIT_RATIO * 100);

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <CheckoutSteps active="review" />
        {trip ? (
          <BookingSummary trip={trip} date={date} group={group} photoUrl={photoUrl} />
        ) : (
          <Skeleton style={styles.summarySkeleton} />
        )}

        <View style={styles.optionGroup}>
          <ThemedText style={styles.sectionHeading}>How would you like to pay?</ThemedText>
          {trip ? (
            <>
              <PaymentOptionCard
                title={`Pay ${depositPct}% deposit now`}
                subtitle={`${formatMoney(deposit, currency)} now`}
                detail={`${formatMoney(balance, currency)} due before the trip`}
                selected={selected === 'deposit'}
                onPress={() => dispatch(setPayment('deposit'))}
              />
              <PaymentOptionCard
                title="Pay in full"
                subtitle={formatMoney(total, currency)}
                detail="No balance to pay later"
                selected={selected === 'full'}
                onPress={() => dispatch(setPayment('full'))}
              />
              <ThemedText themeColor="textSecondary" style={styles.disclaimer}>
                All local taxes & fees are included in the price
              </ThemedText>
            </>
          ) : (
            <>
              <Skeleton style={styles.optionSkeleton} />
              <Skeleton style={styles.optionSkeleton} />
            </>
          )}
        </View>
      </ScrollView>
      <ScreenFooter>
        <PrimaryButton
          label="Continue"
          disabled={!trip}
          onPress={() => router.push('/checkout/customer')}
        />
      </ScreenFooter>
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
  optionGroup: {
    gap: Spacing.two,
  },
  sectionHeading: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: Spacing.one,
  },
  optionSkeleton: {
    height: 92,
    borderRadius: 16,
  },
  disclaimer: {
    fontSize: 12,
  },
});
