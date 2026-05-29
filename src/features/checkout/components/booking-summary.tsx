import { Image } from 'expo-image';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { SectionCard } from '@/components/section-card';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { formatGroupLabel } from '@/features/booking/pricing';
import { formatDateLong } from '@/lib/dates';

import type { GroupSize, Trip } from '../../booking/types';

type BookingSummaryProps = {
  trip: Trip;
  date: string;
  group: GroupSize;
  photoUrl?: string | null;
  children?: ReactNode;
};

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <ThemedText themeColor="textSecondary" style={styles.label}>
        {label}
      </ThemedText>
      <ThemedText style={styles.value}>{value}</ThemedText>
    </View>
  );
}

export function BookingSummary({ trip, date, group, photoUrl, children }: BookingSummaryProps) {
  return (
    <SectionCard>
      {photoUrl ? (
        <Image
          source={{ uri: photoUrl }}
          style={styles.image}
          contentFit="cover"
          transition={150}
          accessibilityLabel={`Photo of ${trip.title}`}
        />
      ) : null}
      <View style={styles.body}>
        <ThemedText style={styles.title}>Your reservation</ThemedText>
        <Row label="Trip" value={trip.title} />
        <Row label="Date" value={formatDateLong(date)} />
        <Row label="Group" value={formatGroupLabel(group)} />
        {children}
      </View>
    </SectionCard>
  );
}

const styles = StyleSheet.create({
  image: {
    height: 140,
    marginHorizontal: -Spacing.three,
    marginTop: -Spacing.three,
  },
  body: {
    gap: Spacing.two,
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: Spacing.three,
  },
  label: {
    fontSize: 14,
  },
  value: {
    fontSize: 14,
    fontWeight: '500',
    flexShrink: 1,
    textAlign: 'right',
  },
});
