import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { ErrorState } from '@/components/error-state';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { groupCount } from '@/features/booking/pricing';
import { setCharter, setTrip } from '@/features/booking/slice';
import { useAvailability, useTrips } from '@/features/charter/hooks';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

import type { Availability, Trip } from '../../booking/types';

import { TripCard, TripCardSkeleton } from './trip-card';

type TripsListProps = {
  charterId: number;
  onSelectTrip: () => void;
};

type MergedTrip = {
  trip: Trip;
  available: boolean;
  unavailableReason: string | null;
};

function reasonLabel(reason: string | null): string | null {
  if (!reason) return null;
  switch (reason) {
    case 'shortNotice':
      return 'Sold out';
    case 'groupSize':
      return 'Group size mismatch';
    case 'unavailable':
      return 'Unavailable';
    default:
      return 'Unavailable';
  }
}

function mergeTripsWithAvailability(
  trips: Trip[],
  availability: Availability[] | undefined,
  group: { adults: number; children: number },
): MergedTrip[] {
  const totalGuests = groupCount(group);
  const byId = new Map(availability?.map((a) => [a.packageId, a]) ?? []);
  return trips.map((trip) => {
    const a = byId.get(trip.id);
    const apiAvailable = a?.available ?? false;
    const fitsMin = totalGuests >= trip.minPersons;
    const fitsMax = trip.maxPersons == null || totalGuests <= trip.maxPersons;
    const available = apiAvailable && fitsMin && fitsMax;
    let unavailableReason: string | null = null;
    if (!available) {
      if (!fitsMin) unavailableReason = `Min ${trip.minPersons} guests`;
      else if (!fitsMax) unavailableReason = `Max ${trip.maxPersons} guests`;
      else unavailableReason = reasonLabel(a?.reason ?? null);
    }
    return { trip, available, unavailableReason };
  });
}

export function TripsList({ charterId, onSelectTrip }: TripsListProps) {
  const dispatch = useAppDispatch();
  const group = useAppSelector((s) => s.booking.draft.group);
  const date = useAppSelector((s) => s.booking.draft.date);

  const tripsQuery = useTrips(charterId);
  const availabilityQuery = useAvailability({
    charterId,
    date,
    groupSize: groupCount(group),
  });

  const merged = useMemo(
    () => mergeTripsWithAvailability(tripsQuery.data ?? [], availabilityQuery.data, group),
    [tripsQuery.data, availabilityQuery.data, group],
  );

  const handleReserve = (trip: Trip) => {
    dispatch(setCharter(charterId));
    dispatch(setTrip(trip.id));
    onSelectTrip();
  };


  if (tripsQuery.isLoading) {
    return (
      <View style={styles.container}>
        <ThemedText style={styles.heading}>Available trips</ThemedText>
        <TripCardSkeleton />
        <TripCardSkeleton />
        <TripCardSkeleton />
      </View>
    );
  }

  if (tripsQuery.isError) {
    return (
      <View style={styles.container}>
        <ThemedText style={styles.heading}>Available trips</ThemedText>
        <ErrorState
          compact
          message="Couldn't load trips for this charter."
          onRetry={() => tripsQuery.refetch()}
        />
      </View>
    );
  }

  if (!date) {
    return (
      <View style={styles.container}>
        <ThemedText style={styles.heading}>Available trips</ThemedText>
        <ThemedText themeColor="textSecondary">Select date to see availability.</ThemedText>
      </View>
    );
  }

  if (availabilityQuery.isLoading) {
    return (
      <View style={styles.container}>
        <ThemedText style={styles.heading}>Available trips</ThemedText>
        <TripCardSkeleton />
        <TripCardSkeleton />
        <TripCardSkeleton />
      </View>
    );
  }

  if (availabilityQuery.isError) {
    return (
      <View style={styles.container}>
        <ThemedText style={styles.heading}>Available trips</ThemedText>
        <ErrorState
          compact
          message="Couldn't check availability."
          onRetry={() => availabilityQuery.refetch()}
        />
      </View>
    );
  }

  const visibleAvailable = merged.filter((m) => m.available);
  const showingNone = merged.length > 0 && visibleAvailable.length === 0;

  return (
    <View style={styles.container}>
      <ThemedText style={styles.heading}>Available trips</ThemedText>
      {merged.length === 0 ? (
        <ThemedText themeColor="textSecondary">No trips on this charter.</ThemedText>
      ) : showingNone ? (
        <ThemedText themeColor="textSecondary">
          No available trips for the current selection. Try a different date or group size.
        </ThemedText>
      ) : (
        merged.map((m) => (
          <TripCard
            key={m.trip.id}
            trip={m.trip}
            group={group}
            available={m.available}
            unavailableReason={m.unavailableReason}
            onReserve={handleReserve}
          />
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.four,
    gap: Spacing.three,
  },
  heading: {
    fontSize: 16,
    fontWeight: '600',
  },
});
