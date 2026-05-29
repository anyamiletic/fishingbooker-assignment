import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Skeleton } from '@/components/skeleton';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

import type { Charter, ReviewSummary } from '../../booking/types';

import { CharterMeta, CharterMetaSkeleton } from './charter-meta';

const TITLE_LINE_HEIGHT = 32;
const DESCRIPTION_LINE_HEIGHT = 20;
const DESCRIPTION_LINES = 3;

type CharterInfoProps = {
  charter: Charter;
  reviews: ReviewSummary | undefined;
};

export function CharterInfo({ charter, reviews }: CharterInfoProps) {
  const [expanded, setExpanded] = useState(false);
  const theme = useTheme();

  return (
    <View>
      <View style={styles.titleBlock}>
        <ThemedText accessibilityRole="header" style={styles.title}>
          {charter.title}
        </ThemedText>
      </View>
      <CharterMeta city={charter.city} reviews={reviews} />
      <Pressable
        style={styles.descriptionBlock}
        onPress={() => setExpanded((v) => !v)}
        accessibilityRole="button"
        accessibilityLabel={expanded ? 'Show less' : 'Show full description'}
      >
        <ThemedText
          themeColor="textSecondary"
          numberOfLines={expanded ? undefined : DESCRIPTION_LINES}
          style={styles.description}
        >
          {charter.description}
          {expanded ? (
            <ThemedText style={[styles.readLess, { color: theme.primary }]}>
              {'  '}Read less
            </ThemedText>
          ) : null}
        </ThemedText>
      </Pressable>
    </View>
  );
}

export function CharterInfoSkeleton() {
  return (
    <View>
      <View style={styles.titleBlock}>
        <Skeleton style={{ height: TITLE_LINE_HEIGHT, width: '60%', borderRadius: 6 }} />
      </View>
      <CharterMetaSkeleton />
      <View style={[styles.descriptionBlock, { gap: Spacing.one }]}>
        <Skeleton style={{ height: DESCRIPTION_LINE_HEIGHT, width: '100%' }} />
        <Skeleton style={{ height: DESCRIPTION_LINE_HEIGHT, width: '95%' }} />
        <Skeleton style={{ height: DESCRIPTION_LINE_HEIGHT, width: '70%' }} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  titleBlock: {
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.three,
  },
  title: {
    fontSize: 24,
    lineHeight: TITLE_LINE_HEIGHT,
    fontWeight: '700',
  },
  descriptionBlock: {
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.two,
  },
  description: {
    fontSize: 15,
    lineHeight: DESCRIPTION_LINE_HEIGHT,
  },
  readLess: {
    fontSize: 15,
    fontWeight: '600',
  },
});
