import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { forwardRef, useImperativeHandle, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { PrimaryButton } from '@/components/primary-button';
import { useSheetBackdrop } from '@/components/sheet-backdrop';
import { Stepper } from '@/components/stepper';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

import type { GroupSize } from '../../booking/types';

export type GroupPickerSheetHandle = {
  present: () => void;
  dismiss: () => void;
};

type GroupPickerSheetProps = {
  value: GroupSize;
  onConfirm: (group: GroupSize) => void;
};

export const GroupPickerSheet = forwardRef<GroupPickerSheetHandle, GroupPickerSheetProps>(
  ({ value, onConfirm }, ref) => {
    const sheetRef = useRef<BottomSheetModal>(null);
    const theme = useTheme();
    const renderBackdrop = useSheetBackdrop();
    const [pending, setPending] = useState<GroupSize>(value);

    useImperativeHandle(ref, () => ({
      present: () => {
        setPending(value);
        sheetRef.current?.present();
      },
      dismiss: () => sheetRef.current?.dismiss(),
    }));

    return (
      <BottomSheetModal
        ref={sheetRef}
        enableDynamicSizing
        backdropComponent={renderBackdrop}
        backgroundStyle={{ backgroundColor: theme.background }}
        handleIndicatorStyle={{ backgroundColor: theme.border }}
      >
        <BottomSheetView style={styles.content}>
          <ThemedText style={styles.title}>How many people?</ThemedText>

          <View style={styles.row}>
            <View>
              <ThemedText style={styles.rowTitle}>Adults</ThemedText>
              <ThemedText themeColor="textSecondary" style={styles.rowHint}>
                Ages 13 or above
              </ThemedText>
            </View>
            <Stepper
              value={pending.adults}
              min={1}
              onChange={(adults) => setPending({ ...pending, adults })}
            />
          </View>

          <View style={styles.row}>
            <View>
              <ThemedText style={styles.rowTitle}>Children</ThemedText>
              <ThemedText themeColor="textSecondary" style={styles.rowHint}>
                Ages 2–12
              </ThemedText>
            </View>
            <Stepper
              value={pending.children}
              min={0}
              onChange={(children) => setPending({ ...pending, children })}
            />
          </View>

          <PrimaryButton
            label="Confirm"
            onPress={() => {
              onConfirm(pending);
              sheetRef.current?.dismiss();
            }}
          />
          <View style={{ height: Spacing.three }} />
        </BottomSheetView>
      </BottomSheetModal>
    );
  },
);

GroupPickerSheet.displayName = 'GroupPickerSheet';

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: Spacing.four,
    paddingBottom: Spacing.four,
    gap: Spacing.three,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    paddingTop: Spacing.two,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.two,
  },
  rowTitle: {
    fontSize: 16,
    fontWeight: '500',
  },
  rowHint: {
    fontSize: 13,
  },
});
