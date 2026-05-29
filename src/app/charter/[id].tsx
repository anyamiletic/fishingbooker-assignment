import { useQueryClient } from '@tanstack/react-query';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';

import { ErrorState } from '@/components/error-state';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import {
  CharterInfo,
  CharterInfoSkeleton,
} from '@/features/charter/components/charter-info';
import { HeroOverlay } from '@/features/charter/components/hero-overlay';
import {
  PhotoCarousel,
  PhotoCarouselSkeleton,
} from '@/features/charter/components/photo-carousel';
import { SelectorsRow } from '@/features/charter/components/selectors-row';
import { TripsList } from '@/features/charter/components/trips-list';
import {
  useCharter,
  useCharterPhotos,
  useReviewSummary,
} from '@/features/charter/hooks';
import { useTheme } from '@/hooks/use-theme';

const GALLERY_ASPECT = 4 / 3;

export default function CharterScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const charterId = Number(id);
  const router = useRouter();
  const theme = useTheme();
  const { width } = useWindowDimensions();
  const galleryHeight = width / GALLERY_ASPECT;
  const queryClient = useQueryClient();

  const charterQuery = useCharter(charterId);
  const photosQuery = useCharterPhotos(charterId);
  const reviewsQuery = useReviewSummary(charterId);

  const [liked, setLiked] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const onBack = () => {
    if (router.canGoBack()) router.back();
  };

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['charter', charterId] }),
        queryClient.invalidateQueries({ queryKey: ['availability'] }),
      ]);
    } finally {
      setRefreshing(false);
    }
  }, [queryClient, charterId]);

  if (charterQuery.isError) {
    return (
      <ThemedView style={[styles.container, styles.centered]}>
        <ErrorState
          title="Couldn't load this charter"
          onRetry={() => charterQuery.refetch()}
        />
      </ThemedView>
    );
  }

  const photosEmpty = photosQuery.data && photosQuery.data.length === 0;
  const photosFailed = photosQuery.isError;

  return (
    <ThemedView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={theme.primary}
            colors={[theme.primary]}
          />
        }
      >
        <View>
          {photosQuery.isLoading ? (
            <PhotoCarouselSkeleton />
          ) : photosFailed || photosEmpty ? (
            <View
              accessibilityLabel={photosFailed ? 'Photos failed to load' : 'No photos available'}
              style={[
                styles.galleryPlaceholder,
                { height: galleryHeight, backgroundColor: theme.backgroundElement },
              ]}
            >
              <ThemedText themeColor="textSecondary" style={styles.galleryPlaceholderText}>
                {photosFailed ? 'Photos unavailable' : 'No photos'}
              </ThemedText>
            </View>
          ) : (
            <PhotoCarousel photos={photosQuery.data ?? []} />
          )}
          <HeroOverlay onBack={onBack} onToggleLike={() => setLiked((v) => !v)} liked={liked} />
        </View>

        {charterQuery.isLoading || !charterQuery.data ? (
          <CharterInfoSkeleton />
        ) : (
          <CharterInfo charter={charterQuery.data} reviews={reviewsQuery.data} />
        )}

        <SelectorsRow />
        <TripsList charterId={charterId} onSelectTrip={() => router.push('/checkout')} />
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centered: {
    justifyContent: 'center',
  },
  scrollContent: {
    paddingBottom: Spacing.six,
  },
  galleryPlaceholder: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  galleryPlaceholderText: {
    fontSize: 14,
  },
});
