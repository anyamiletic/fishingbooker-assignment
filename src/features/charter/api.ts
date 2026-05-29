import { apiGet } from '@/lib/api/client';

import type {
  Availability,
  Charter,
  CharterPhoto,
  ReviewSummary,
  Trip,
} from '../booking/types';

const TRIP_FIELDS = [
  'id',
  'price',
  'min_persons',
  'max_persons',
  'hours',
  'currency',
  'title',
  'description',
  'package_type',
].join(',');

type RawPhoto = {
  id: string;
  alt_text: string | null;
  cardinal: string;
  aspect_ratio: string;
  urls: {
    f: string;
    fb: string;
    mb: string;
    m: string;
    s: string;
    sb: string;
    t: string;
    tb: string;
    small: string;
    thumbnail: string;
    public: string;
  };
};

type RawTrip = {
  id: string;
  title: string;
  description: string;
  price: string;
  hours: number;
  min_persons: number | null;
  max_persons: number | null;
  package_type: string;
  currency: string;
};

type RawAvailability = {
  package_id: number;
  available: boolean;
  spots_available: number | null;
  reason: string | null;
  free_cancellation_until: string | null;
  is_instant_book: boolean;
};

export async function fetchCharter(charterId: number, signal?: AbortSignal): Promise<Charter> {
  const raw = await apiGet<{ title: string; description: string; city?: string | null }>(
    `charters/${charterId}?fields=title,description,city`,
    signal,
  );
  return { title: raw.title, description: raw.description, city: raw.city ?? null };
}

type RawReview = {
  rating_overall: string | number | null;
};

export async function fetchReviewSummary(
  charterId: number,
  signal?: AbortSignal,
): Promise<ReviewSummary> {
  const raw = await apiGet<RawReview[]>(`reviews?charter_id=${charterId}`, signal);
  const ratings = raw
    .map((r) => Number(r.rating_overall))
    .filter((n) => Number.isFinite(n) && n > 0);
  const count = ratings.length;
  const average = count === 0 ? 0 : ratings.reduce((sum, n) => sum + n, 0) / count;
  return { count, average };
}

export async function fetchCharterPhotos(
  charterId: number,
  signal?: AbortSignal,
): Promise<CharterPhoto[]> {
  const raw = await apiGet<RawPhoto[]>(`charter_photos?charter_id=${charterId}`, signal);
  return raw
    .slice()
    .sort((a, b) => Number(a.cardinal) - Number(b.cardinal))
    .map((p) => ({
      id: p.id,
      url: p.urls.f,
      altText: p.alt_text,
      aspectRatio: Number(p.aspect_ratio),
    }));
}

export async function fetchTrips(charterId: number, signal?: AbortSignal): Promise<Trip[]> {
  const raw = await apiGet<RawTrip[]>(
    `packages?charter_id=${charterId}&fields=${TRIP_FIELDS}`,
    signal,
  );
  return raw.map((t) => ({
    id: Number(t.id),
    title: t.title,
    description: t.description,
    price: Number(t.price),
    currency: t.currency,
    hours: t.hours,
    minPersons: t.min_persons ?? 1,
    maxPersons: t.max_persons,
    packageType: t.package_type,
  }));
}

export async function fetchAvailability(
  params: { charterId: number; date: string; groupSize: number; bookingDays?: number },
  signal?: AbortSignal,
): Promise<Availability[]> {
  const { charterId, date, groupSize, bookingDays = 1 } = params;
  const raw = await apiGet<Record<string, RawAvailability>>(
    `package_availabilities?charter_id=${charterId}&trip_date=${date}&group_size=${groupSize}&booking_days=${bookingDays}`,
    signal,
  );
  return Object.values(raw).map((a) => ({
    packageId: a.package_id,
    available: a.available,
    spotsAvailable: a.spots_available,
    reason: a.reason,
    freeCancellationUntil: a.free_cancellation_until,
    isInstantBook: a.is_instant_book,
  }));
}
