import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { forwardRef, useImperativeHandle, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Calendar } from 'react-native-calendars';

import { PrimaryButton } from '@/components/primary-button';
import { useSheetBackdrop } from '@/components/sheet-backdrop';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { todayIso } from '@/lib/dates';

export type DatePickerSheetHandle = {
  present: () => void;
  dismiss: () => void;
};

type DatePickerSheetProps = {
  value: string | null;
  onConfirm: (date: string) => void;
};

export const DatePickerSheet = forwardRef<DatePickerSheetHandle, DatePickerSheetProps>(
  ({ value, onConfirm }, ref) => {
    const sheetRef = useRef<BottomSheetModal>(null);
    const theme = useTheme();
    const renderBackdrop = useSheetBackdrop();
    const today = todayIso();
    const [pending, setPending] = useState<string>(value ?? today);

    useImperativeHandle(ref, () => ({
      present: () => {
        setPending(value ?? today);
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
          <ThemedText style={styles.title}>Select date</ThemedText>
          <Calendar
            current={pending}
            minDate={today}
            onDayPress={(day) => setPending(day.dateString)}
            markedDates={{ [pending]: { selected: true, selectedColor: theme.primary } }}
            theme={{
              backgroundColor: theme.background,
              calendarBackground: theme.background,
              textSectionTitleColor: theme.textSecondary,
              dayTextColor: theme.text,
              monthTextColor: theme.text,
              todayTextColor: theme.primary,
              arrowColor: theme.primary,
              textDisabledColor: theme.textSecondary,
            }}
          />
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

DatePickerSheet.displayName = 'DatePickerSheet';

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
});
