import { StyleSheet, View } from 'react-native';

import { Skeleton } from '@/components/skeleton';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import MapIcon from '@/assets/icons/map-pin.svg';
import StarIcon from '@/assets/icons/star.svg';

import type { ReviewSummary } from '../../booking/types';

const META_LINE_HEIGHT = 20;
const ICON_SIZE = 12;

type CharterMetaProps = {
  city: string | null;
  reviews: ReviewSummary | undefined;
};

export function CharterMeta({ city, reviews }: CharterMetaProps) {
  const hasReviews = reviews && reviews.count > 0;
  return (
    <View style={styles.row}>
      {city && (
        <View
          accessibilityLabel={`Location: ${city}`}
          accessible
          style={styles.textRow}
        >
          <MapIcon width={ICON_SIZE} height={ICON_SIZE} />
          <ThemedText themeColor="textSecondary" style={styles.text}>
            {city}
          </ThemedText>
        </View>
      )}
      {city && hasReviews && (
        <ThemedText
          themeColor="textSecondary"
          style={styles.dot}
          accessibilityElementsHidden
          importantForAccessibility="no"
        >
          ·
        </ThemedText>
      )}
      {hasReviews && (
        <View
          accessibilityLabel={`Rating ${reviews.average.toFixed(1)} out of 5, ${reviews.count} reviews`}
          accessible
          style={styles.textRow}
        >
          <StarIcon width={ICON_SIZE} height={ICON_SIZE} />
          <ThemedText themeColor="textSecondary" style={styles.text}>
            {reviews.average.toFixed(1)}
            <ThemedText themeColor="textSecondary"> ({reviews.count})</ThemedText>
          </ThemedText>
        </View>
      )}
    </View>
  );
}

export function CharterMetaSkeleton() {
  return (
    <View style={styles.row}>
      <Skeleton style={{ height: META_LINE_HEIGHT, width: 140 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.one,
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: META_LINE_HEIGHT,
    gap: Spacing.two,
  },
  textRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
  },
  text: {
    fontSize: 14,
    lineHeight: META_LINE_HEIGHT,
  },
  dot: {
    fontSize: 14,
    lineHeight: META_LINE_HEIGHT,
  },
});
