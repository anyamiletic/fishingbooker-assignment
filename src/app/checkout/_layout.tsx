import { Stack } from 'expo-router';

import { useTheme } from '@/hooks/use-theme';

export default function CheckoutLayout() {
  const theme = useTheme();
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: theme.background },
        headerTitleStyle: { fontSize: 16, fontWeight: '600' },
        headerTintColor: theme.text,
        headerShadowVisible: false,
        headerBackTitle: 'Back',
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Booking details' }} />
      <Stack.Screen name="customer" options={{ title: 'Your details' }} />
      <Stack.Screen name="payment" options={{ title: 'Payment' }} />
      <Stack.Screen
        name="confirmation"
        options={{
          title: 'Confirmation',
          headerBackVisible: false,
          gestureEnabled: false,
        }}
      />
    </Stack>
  );
}
