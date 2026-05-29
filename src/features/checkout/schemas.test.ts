import { cardSchema, customerSchema } from './schemas';

const validCustomer = {
  firstName: 'Jane',
  lastName: 'Doe',
  email: 'jane@example.com',
  phone: '+1 555 123 4567',
};

describe('customerSchema', () => {
  test('accepts a valid customer', () => {
    expect(customerSchema.safeParse(validCustomer).success).toBe(true);
  });

  test('rejects empty first name', () => {
    expect(
      customerSchema.safeParse({ ...validCustomer, firstName: '   ' }).success,
    ).toBe(false);
  });

  test('rejects malformed email', () => {
    expect(
      customerSchema.safeParse({ ...validCustomer, email: 'not-an-email' }).success,
    ).toBe(false);
  });

  test('rejects too-short phone', () => {
    expect(customerSchema.safeParse({ ...validCustomer, phone: '123' }).success).toBe(false);
  });
});

const validCard = {
  number: '4242 4242 4242 4242',
  holder: 'Jane Doe',
  expiry: '12/30',
  cvc: '123',
};

describe('cardSchema', () => {
  test('accepts a valid card', () => {
    expect(cardSchema.safeParse(validCard).success).toBe(true);
  });

  test('strips spaces from card number', () => {
    const parsed = cardSchema.parse(validCard);
    expect(parsed.number).toBe('4242424242424242');
  });

  test('rejects a too-short card number', () => {
    expect(cardSchema.safeParse({ ...validCard, number: '1234' }).success).toBe(false);
  });

  test('rejects bad expiry format', () => {
    expect(cardSchema.safeParse({ ...validCard, expiry: '1230' }).success).toBe(false);
    expect(cardSchema.safeParse({ ...validCard, expiry: '13/30' }).success).toBe(false);
  });

  test('rejects expired card', () => {
    expect(cardSchema.safeParse({ ...validCard, expiry: '01/20' }).success).toBe(false);
  });

  test('rejects too-short CVC', () => {
    expect(cardSchema.safeParse({ ...validCard, cvc: '12' }).success).toBe(false);
  });
});
