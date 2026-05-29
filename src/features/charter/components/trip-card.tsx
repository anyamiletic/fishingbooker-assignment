import { StyleSheet, View } from 'react-native';

import { PrimaryButton } from '@/components/primary-button';
import { Skeleton } from '@/components/skeleton';
import { ThemedText } from '@/components/themed-text';
import { Radii, Spacing } from '@/constants/theme';
import { formatMoney, totalCents } from '@/features/booking/pricing';
import { useTheme } from '@/hooks/use-theme';
import UsersIcon from '@/assets/icons/users.svg';
import ClockIcon from '@/assets/icons/clock.svg';

import type { GroupSize, Trip } from '../../booking/types';

const CARD_MIN_HEIGHT = 148;
const ICON_SIZE = 18;

function capacityLabel(trip: Trip): string {
  if (trip.maxPersons == null) return `min ${trip.minPersons}`;
  return `up to ${trip.maxPersons}`;
}

function hoursLabel(trip: Trip): string {
  return trip.hours === 1 ? '1 hour' : `${trip.hours} hours`;
}

type TripCardProps = {
  trip: Trip;
  group: GroupSize;
  available: boolean;
  unavailableReason: string | null;
  onReserve: (trip: Trip) => void;
};

export function TripCard({ trip, group, available, unavailableReason, onReserve }: TripCardProps) {
  const theme = useTheme();
  const price = formatMoney(totalCents(trip, group), trip.currency);

  return (
    <View
      style={[styles.card, { backgroundColor: theme.backgroundElement, borderColor: theme.border }]}
    >
      <View style={styles.header}>
        <View style={styles.headerText}>
          <ThemedText style={styles.title} numberOfLines={1}>
            {trip.title}
          </ThemedText>
          <View style={styles.subtitleRow}>
            <ClockIcon width={ICON_SIZE} height={ICON_SIZE} />
            <ThemedText themeColor="textSecondary" style={styles.meta}>
              {hoursLabel(trip)}
            </ThemedText>
            <UsersIcon width={ICON_SIZE} height={ICON_SIZE} />
            <ThemedText themeColor="textSecondary" style={styles.meta}>
              {' '}
              {capacityLabel(trip)}
            </ThemedText>
          </View>
        </View>
        <View style={styles.price}>
          <ThemedText style={styles.priceValue}>{price}</ThemedText>
          <ThemedText themeColor="textSecondary" style={styles.priceUnit}>
            per trip
          </ThemedText>
        </View>
      </View>

      <PrimaryButton
        label={available ? 'Reserve' : (unavailableReason ?? 'Unavailable')}
        disabled={!available}
        onPress={() => onReserve(trip)}
      />
    </View>
  );
}

export function TripCardSkeleton() {
  return (
    <View style={[styles.card, { minHeight: CARD_MIN_HEIGHT, justifyContent: 'space-between' }]}>
      <View style={{ gap: Spacing.two }}>
        <Skeleton style={{ height: 18, width: '70%' }} />
        <Skeleton style={{ height: 14, width: '50%' }} />
      </View>
      <Skeleton style={{ height: 40, width: '100%', borderRadius: Radii.md }} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: Radii.lg,
    padding: Spacing.three,
    gap: Spacing.three,
    minHeight: CARD_MIN_HEIGHT,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: Spacing.three,
  },
  headerText: {
    flex: 1,
    gap: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 22,
  },
  subtitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
  },
  meta: {
    fontSize: 13,
    lineHeight: 18,
  },
  price: {
    alignItems: 'flex-end',
  },
  priceValue: {
    fontSize: 18,
    fontWeight: '700',
    lineHeight: 22,
  },
  priceUnit: {
    fontSize: 12,
    lineHeight: 16,
  },
});
