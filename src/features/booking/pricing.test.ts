import {
  DEPOSIT_RATIO,
  depositCents,
  dueNowCents,
  formatGroupLabel,
  formatMoney,
  groupCount,
  totalCents,
} from './pricing';
import type { Trip } from './types';

const trip: Trip = {
  id: 1,
  title: 'Half-day inshore',
  description: '',
  price: 500,
  currency: 'USD',
  hours: 4,
  minPersons: 1,
  maxPersons: 4,
  packageType: 'D',
};

describe('groupCount', () => {
  test('sums adults and children', () => {
    expect(groupCount({ adults: 2, children: 1 })).toBe(3);
  });
});

describe('formatGroupLabel', () => {
  test('singular for one person', () => {
    expect(formatGroupLabel({ adults: 1, children: 0 })).toBe('1 person');
  });
  test('plural for more than one', () => {
    expect(formatGroupLabel({ adults: 2, children: 1 })).toBe('3 persons');
  });
});

describe('totalCents', () => {
  test('converts price to cents independent of group size', () => {
    expect(totalCents(trip, { adults: 2, children: 0 })).toBe(50000);
    expect(totalCents(trip, { adults: 4, children: 0 })).toBe(50000);
  });
});

describe('depositCents', () => {
  test('matches DEPOSIT_RATIO of total', () => {
    expect(depositCents(trip, { adults: 1, children: 0 })).toBe(
      Math.round(50000 * DEPOSIT_RATIO),
    );
  });
});

describe('dueNowCents', () => {
  const g = { adults: 1, children: 0 };
  test('full charges total', () => {
    expect(dueNowCents(trip, g, 'full')).toBe(50000);
  });
  test('deposit charges deposit', () => {
    expect(dueNowCents(trip, g, 'deposit')).toBe(Math.round(50000 * DEPOSIT_RATIO));
  });
});

describe('formatMoney', () => {
  test('USD prefixes with $', () => {
    expect(formatMoney(50000, 'USD')).toBe('$500');
  });
  test('non-USD has no symbol', () => {
    expect(formatMoney(50000, 'EUR')).toBe('500');
  });
});
