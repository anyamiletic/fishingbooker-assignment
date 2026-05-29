import { Image } from 'expo-image';
import { useCallback, useState } from 'react';
import {
  FlatList,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';

import { Skeleton } from '@/components/skeleton';

import type { CharterPhoto } from '../../booking/types';

const ASPECT_RATIO = 4 / 3;
const DOT_SIZE = 6;
const DOT_ACTIVE_WIDTH = 20;
const DOT_GAP = 6;
const MAX_DOTS = 10;

type PhotoCarouselProps = {
  photos: CharterPhoto[];
};

export function PhotoCarousel({ photos }: PhotoCarouselProps) {
  const { width } = useWindowDimensions();
  const height = width / ASPECT_RATIO;
  const [activeIndex, setActiveIndex] = useState(0);

  const onMomentumScrollEnd = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      const offsetX = e.nativeEvent.contentOffset.x;
      const next = Math.round(offsetX / width);
      if (next !== activeIndex) setActiveIndex(next);
    },
    [width, activeIndex],
  );

  return (
    <View
      accessibilityLabel={`Photo gallery, ${photos.length} ${photos.length === 1 ? 'photo' : 'photos'}`}
      style={[styles.container, { height }]}
    >
      <FlatList
        data={photos}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        onMomentumScrollEnd={onMomentumScrollEnd}
        renderItem={({ item }) => (
          <Image
            source={{ uri: item.url }}
            style={{ width, height }}
            contentFit="cover"
            transition={150}
            accessibilityLabel={item.altText ?? undefined}
          />
        )}
      />
      {photos.length > 1 && (
        <View style={styles.dotsRow} pointerEvents="none">
          {(() => {
            const dotCount = Math.min(photos.length, MAX_DOTS);
            const activeDot =
              photos.length <= 1
                ? 0
                : Math.round((activeIndex * (dotCount - 1)) / (photos.length - 1));
            return Array.from({ length: dotCount }, (_, i) => (
              <View
                key={i}
                style={[
                  styles.dot,
                  {
                    backgroundColor: i === activeDot ? '#ffffff' : 'rgba(255,255,255,0.55)',
                    width: i === activeDot ? DOT_ACTIVE_WIDTH : DOT_SIZE,
                  },
                ]}
              />
            ));
          })()}
        </View>
      )}
    </View>
  );
}

export function PhotoCarouselSkeleton() {
  const { width } = useWindowDimensions();
  const height = width / ASPECT_RATIO;
  return <Skeleton style={{ width, height, borderRadius: 0 }} />;
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
  dotsRow: {
    position: 'absolute',
    bottom: 16,
    left: 12,
    right: 0,
    flexDirection: 'row',
    gap: DOT_GAP,
  },
  dot: {
    height: DOT_SIZE,
    borderRadius: DOT_SIZE / 2,
  },
});
