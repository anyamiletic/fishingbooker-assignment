export type Charter = {
  title: string;
  description: string;
  city: string | null;
};

export type ReviewSummary = {
  count: number;
  average: number;
};

export type CharterPhoto = {
  id: string;
  url: string;
  altText: string | null;
  aspectRatio: number;
};

export type Trip = {
  id: number;
  title: string;
  description: string;
  price: number;
  currency: string;
  hours: number;
  minPersons: number;
  maxPersons: number | null;
  packageType: string;
};

export type Availability = {
  packageId: number;
  available: boolean;
  spotsAvailable: number | null;
  reason: string | null;
  freeCancellationUntil: string | null;
  isInstantBook: boolean;
};

export type GroupSize = {
  adults: number;
  children: number;
};

export type PaymentMethod = 'full' | 'deposit';

export type CustomerDetails = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
};

export type CardDetails = {
  number: string;
  holder: string;
  expiry: string;
  cvc: string;
};

export type BookingDraft = {
  charterId: number | null;
  tripId: number | null;
  date: string | null;
  group: GroupSize;
  customer: CustomerDetails | null;
  payment: PaymentMethod | null;
  card: CardDetails | null;
};

export type BookingReceipt = {
  reference: string;
  trip: Trip;
  date: string;
  group: GroupSize;
  customer: CustomerDetails;
  payment: PaymentMethod;
  totalCents: number;
  paidCents: number;
  currency: string;
  createdAt: string;
};
