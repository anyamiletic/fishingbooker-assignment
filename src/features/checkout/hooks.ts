import { useMutation } from '@tanstack/react-query';

import {
  dueNowCents,
  totalCents,
} from '@/features/booking/pricing';

import type {
  BookingReceipt,
  CardDetails,
  CustomerDetails,
  GroupSize,
  PaymentMethod,
  Trip,
} from '../booking/types';

type SubmitParams = {
  trip: Trip;
  date: string;
  group: GroupSize;
  customer: CustomerDetails;
  payment: PaymentMethod;
  card: CardDetails;
};

function generateReference(): string {
  const tail = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `FB-${tail}`;
}

async function submitBookingMock(params: SubmitParams): Promise<BookingReceipt> {
  await new Promise((resolve) => setTimeout(resolve, 1500));
  if (params.card.number.endsWith('0000')) {
    throw new Error('Your card was declined. Try a different payment method.');
  }
  const total = totalCents(params.trip, params.group);
  const paid = dueNowCents(params.trip, params.group, params.payment);
  return {
    reference: generateReference(),
    trip: params.trip,
    date: params.date,
    group: params.group,
    customer: params.customer,
    payment: params.payment,
    totalCents: total,
    paidCents: paid,
    currency: params.trip.currency,
    createdAt: new Date().toISOString(),
  };
}

export function useSubmitBooking() {
  return useMutation({
    mutationFn: submitBookingMock,
  });
}
