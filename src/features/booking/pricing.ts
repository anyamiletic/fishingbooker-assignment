import type { GroupSize, PaymentMethod, Trip } from './types';

export const DEPOSIT_RATIO = 0.2;

export function groupCount(group: GroupSize): number {
  return group.adults + group.children;
}

export function formatGroupLabel(group: GroupSize): string {
  const total = groupCount(group);
  return total === 1 ? '1 person' : `${total} persons`;
}

export function totalCents(trip: Trip, _group: GroupSize): number {
  return Math.round(trip.price * 100);
}

export function depositCents(trip: Trip, group: GroupSize): number {
  return Math.round(totalCents(trip, group) * DEPOSIT_RATIO);
}

export function dueNowCents(
  trip: Trip,
  group: GroupSize,
  payment: PaymentMethod,
): number {
  return payment === 'full' ? totalCents(trip, group) : depositCents(trip, group);
}

export function formatMoney(amountCents: number, currency: string): string {
  const value = amountCents / 100;
  return `${currency === 'USD' ? '$' : ''}${value.toFixed(0)}`;
}
