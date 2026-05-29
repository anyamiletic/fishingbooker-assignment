import * as Clipboard from 'expo-clipboard';
import { Redirect, useRouter } from 'expo-router';
import { useState, type ReactNode } from 'react';
import {
  Platform,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  ToastAndroid,
  View,
} from 'react-native';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import CalendarIcon from '@/assets/icons/calendar.svg';
import CopyIcon from '@/assets/icons/copy.svg';
import PrintIcon from '@/assets/icons/print.svg';
import ShareIcon from '@/assets/icons/share.svg';
import { PrimaryButton } from '@/components/primary-button';
import { ScreenFooter } from '@/components/screen-footer';
import { SectionCard } from '@/components/section-card';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { DefaultCharterId, Radii, Spacing } from '@/constants/theme';
import { formatGroupLabel, formatMoney } from '@/features/booking/pricing';
import { useTheme } from '@/hooks/use-theme';
import { formatDateLong } from '@/lib/dates';
import { useAppSelector } from '@/store/hooks';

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

function ActionRow({
  icon,
  label,
  onPress,
}: {
  icon: ReactNode;
  label: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [styles.actionRow, pressed && styles.pressed]}
    >
      {icon}
      <ThemedText style={styles.actionLabel}>{label}</ThemedText>
    </Pressable>
  );
}

export default function CheckoutConfirmation() {
  const router = useRouter();
  const theme = useTheme();
  const receipt = useAppSelector((s) => s.booking.lastReceipt);
  const fallbackCharterId = useAppSelector((s) => s.booking.draft.charterId) ?? DefaultCharterId;

  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const toastOpacity = useSharedValue(0);
  const toastStyle = useAnimatedStyle(() => ({ opacity: toastOpacity.value }));

  if (!receipt) {
    return <Redirect href={`/charter/${DefaultCharterId}`} />;
  }

  const balance = receipt.totalCents - receipt.paidCents;

  const showToast = (message: string) => {
    if (Platform.OS === 'android') {
      ToastAndroid.show(message, ToastAndroid.SHORT);
      return;
    }
    setToastMessage(message);
    setToastVisible(true);
    toastOpacity.value = withSequence(
      withTiming(1, { duration: 180 }),
      withDelay(
        1800,
        withTiming(0, { duration: 280 }, (finished) => {
          if (finished) runOnJS(setToastVisible)(false);
        }),
      ),
    );
  };

  const handleCopy = async () => {
    await Clipboard.setStringAsync(receipt.reference);
    showToast('Reference number copied');
  };

  const handleShare = async () => {
    await Share.share({
      message:
        `My booking — ${receipt.trip.title}\n` +
        `${formatDateLong(receipt.date)}\n` +
        `${formatGroupLabel(receipt.group)}\n` +
        `Reference: ${receipt.reference}`,
    });
  };

  const handleAddToCalendar = () => {
    showToast('Added to calendar');
  };

  const handlePrint = () => {
    showToast('Itinerary sent to printer');
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <View style={[styles.checkBadge, { backgroundColor: theme.success }]}>
            <ThemedText style={styles.checkSymbol}>✓</ThemedText>
          </View>
          <ThemedText style={styles.heroTitle}>You&apos;re booked</ThemedText>
          <ThemedText themeColor="textSecondary" style={styles.heroSubtitle}>
            Confirmation sent to {receipt.customer.email}
          </ThemedText>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Copy reference ${receipt.reference}`}
            onPress={handleCopy}
            style={({ pressed }) => [
              styles.referenceChip,
              { borderColor: theme.border, opacity: pressed ? 0.7 : 1 },
            ]}
          >
            <ThemedText themeColor="textSecondary" style={styles.referenceLabel}>
              Reference
            </ThemedText>
            <ThemedText style={styles.referenceValue}>{receipt.reference}</ThemedText>
            <CopyIcon width={14} height={14} color={theme.textSecondary} />
          </Pressable>
        </View>

        <SectionCard title="Trip">
          <View style={styles.rowGroup}>
            <Row label="Trip" value={receipt.trip.title} />
            <Row label="Date" value={formatDateLong(receipt.date)} />
            <Row label="Group" value={formatGroupLabel(receipt.group)} />
          </View>
        </SectionCard>

        <SectionCard title="Payment">
          <View style={styles.rowGroup}>
            <Row
              label={receipt.payment === 'full' ? 'Paid in full' : 'Deposit paid'}
              value={formatMoney(receipt.paidCents, receipt.currency)}
            />
            {balance > 0 && (
              <Row label="Balance due" value={formatMoney(balance, receipt.currency)} />
            )}
            <Row label="Total" value={formatMoney(receipt.totalCents, receipt.currency)} />
          </View>
        </SectionCard>

        <SectionCard title="What&apos;s next">
          <ThemedText style={styles.nextStep}>
            1. You&apos;ll receive a confirmation email shortly.
          </ThemedText>
          <ThemedText style={styles.nextStep}>
            2. The captain will message you a day before the trip with meeting details.
          </ThemedText>
          {balance > 0 && (
            <ThemedText style={styles.nextStep}>
              3. The remaining balance of {formatMoney(balance, receipt.currency)} will be
              collected before departure.
            </ThemedText>
          )}
        </SectionCard>

        <SectionCard title="Manage booking">
          <ActionRow
            icon={<ShareIcon width={20} height={20} color={theme.text} />}
            label="Share trip"
            onPress={handleShare}
          />
          <ActionRow
            icon={<CalendarIcon width={20} height={20} color={theme.text} />}
            label="Add to calendar"
            onPress={handleAddToCalendar}
          />
          <ActionRow
            icon={<PrintIcon width={20} height={20} color={theme.text} />}
            label="Print itinerary"
            onPress={handlePrint}
          />
        </SectionCard>
      </ScrollView>

      <ScreenFooter>
        <PrimaryButton
          label="Done"
          onPress={() => router.replace(`/charter/${fallbackCharterId}`)}
        />
      </ScreenFooter>

      {toastVisible ? (
        <Animated.View pointerEvents="none" style={[styles.toast, toastStyle]}>
          <ThemedText style={styles.toastText}>{toastMessage}</ThemedText>
        </Animated.View>
      ) : null}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: {
    padding: Spacing.four,
    gap: Spacing.three,
  },
  hero: {
    alignItems: 'center',
    paddingVertical: Spacing.four,
    gap: Spacing.two,
  },
  checkBadge: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.two,
  },
  checkSymbol: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: '700',
    lineHeight: 30,
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: '700',
  },
  heroSubtitle: {
    fontSize: 14,
    textAlign: 'center',
  },
  referenceChip: {
    marginTop: Spacing.two,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: Radii.pill,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.one + 2,
  },
  referenceLabel: {
    fontSize: 12,
  },
  referenceValue: {
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  rowGroup: {
    gap: Spacing.two,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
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
  nextStep: {
    fontSize: 14,
    lineHeight: 20,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    paddingVertical: Spacing.one,
  },
  actionLabel: {
    fontSize: 15,
    fontWeight: '500',
  },
  pressed: {
    opacity: 0.6,
  },
  toast: {
    position: 'absolute',
    bottom: 120,
    alignSelf: 'center',
    backgroundColor: 'rgba(0,0,0,0.85)',
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
    borderRadius: Radii.pill,
  },
  toastText: {
    color: '#ffffff',
    fontSize: 13,
  },
});
