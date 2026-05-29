import { useRef } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radii, Spacing } from '@/constants/theme';
import { formatGroupLabel } from '@/features/booking/pricing';
import { setDate, setGroup } from '@/features/booking/slice';
import { useTheme } from '@/hooks/use-theme';
import { formatDateShort } from '@/lib/dates';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import CalendarIcon from '@/assets/icons/calendar.svg';
import UsersIcon from '@/assets/icons/users.svg';
import LeftIcon from '@/assets/icons/left.svg';

import { DatePickerSheet, type DatePickerSheetHandle } from './date-picker-sheet';
import { GroupPickerSheet, type GroupPickerSheetHandle } from './group-picker-sheet';

const ICON_SIZE = 18;

export function SelectorsRow() {
  const dispatch = useAppDispatch();
  const theme = useTheme();
  const date = useAppSelector((s) => s.booking.draft.date);
  const group = useAppSelector((s) => s.booking.draft.group);

  const dateSheet = useRef<DatePickerSheetHandle>(null);
  const groupSheet = useRef<GroupPickerSheetHandle>(null);

  return (
    <View style={styles.row}>
      <Pressable
        accessibilityLabel="Select date"
        onPress={() => dateSheet.current?.present()}
        style={({ pressed }) => [
          styles.cell,
          { borderColor: theme.border, opacity: pressed ? 0.7 : 1 },
        ]}
      >
        <CalendarIcon width={ICON_SIZE} height={ICON_SIZE} />
        <View>
          <ThemedText themeColor="textSecondary" style={styles.label}>
            Date
          </ThemedText>
          <ThemedText style={styles.value}>{date ? formatDateShort(date) : 'Pick date'}</ThemedText>
        </View>
        <LeftIcon width={ICON_SIZE} height={ICON_SIZE} style={styles.arrowDown} />
      </Pressable>

      <Pressable
        accessibilityLabel="Select group size"
        onPress={() => groupSheet.current?.present()}
        style={({ pressed }) => [
          styles.cell,
          { borderColor: theme.border, opacity: pressed ? 0.7 : 1 },
        ]}
      >
        <UsersIcon width={ICON_SIZE} height={ICON_SIZE} />
        <View>
          <ThemedText themeColor="textSecondary" style={styles.label}>
            Guests
          </ThemedText>
          <ThemedText style={styles.value}>{formatGroupLabel(group)}</ThemedText>
        </View>
        <LeftIcon width={ICON_SIZE} height={ICON_SIZE} style={styles.arrowDown} />
      </Pressable>

      <DatePickerSheet ref={dateSheet} value={date} onConfirm={(next) => dispatch(setDate(next))} />
      <GroupPickerSheet
        ref={groupSheet}
        value={group}
        onConfirm={(next) => dispatch(setGroup(next))}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: Spacing.two,
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.three,
  },
  cell: {
    flex: 1,
    borderWidth: 2,
    borderRadius: Radii.md,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    gap: 8,
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
  },
  label: {
    fontSize: 12,
    lineHeight: 14,
  },
  value: {
    fontSize: 15,
    fontWeight: '500',
    lineHeight: 20,
  },
  arrowDown: {
    transform: [{ rotate: '270deg' }],
    marginLeft: 'auto',
  },
});
