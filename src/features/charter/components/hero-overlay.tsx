import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import HeartEmpty from '@/assets/icons/heart-empty.svg';
import HeartFilled from '@/assets/icons/heart-filled.svg';
import Left from '@/assets/icons/left.svg';
import { Spacing } from '@/constants/theme';

const BUTTON_SIZE = 36;
const ICON_SIZE = 20;
const ICON_COLOR = '#1A1A1A';
const HEART_LIKED_COLOR = '#E5675D';

type HeroOverlayProps = {
  onBack: () => void;
  onToggleLike: () => void;
  liked: boolean;
};

export function HeroOverlay({ onBack, onToggleLike, liked }: HeroOverlayProps) {
  const insets = useSafeAreaInsets();
  return (
    <View
      pointerEvents="box-none"
      style={[styles.container, { top: insets.top + Spacing.two }]}
    >
      <Pressable
        accessibilityLabel="Back"
        onPress={onBack}
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      >
        <Left width={ICON_SIZE} height={ICON_SIZE} color={ICON_COLOR} />
      </Pressable>
      <Pressable
        accessibilityLabel={liked ? 'Unlike' : 'Like'}
        onPress={onToggleLike}
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      >
        {liked ? (
          <HeartFilled width={ICON_SIZE} height={ICON_SIZE} color={HEART_LIKED_COLOR} />
        ) : (
          <HeartEmpty width={ICON_SIZE} height={ICON_SIZE} color={ICON_COLOR} />
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: Spacing.three,
    right: Spacing.three,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  button: {
    width: BUTTON_SIZE,
    height: BUTTON_SIZE,
    borderRadius: BUTTON_SIZE / 2,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.7,
  },
});
