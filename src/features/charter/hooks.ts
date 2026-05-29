import { useQuery } from '@tanstack/react-query';

import {
  fetchAvailability,
  fetchCharter,
  fetchCharterPhotos,
  fetchReviewSummary,
  fetchTrips,
} from './api';

export function useCharter(charterId: number | null) {
  return useQuery({
    queryKey: ['charter', charterId],
    queryFn: ({ signal }) => fetchCharter(charterId as number, signal),
    enabled: typeof charterId === 'number' && charterId > 0,
    staleTime: 1000 * 60 * 5,
  });
}

export function useCharterPhotos(charterId: number | null) {
  return useQuery({
    queryKey: ['charter', charterId, 'photos'],
    queryFn: ({ signal }) => fetchCharterPhotos(charterId as number, signal),
    enabled: typeof charterId === 'number' && charterId > 0,
    staleTime: 1000 * 60 * 5,
  });
}

export function useReviewSummary(charterId: number | null) {
  return useQuery({
    queryKey: ['charter', charterId, 'reviewSummary'],
    queryFn: ({ signal }) => fetchReviewSummary(charterId as number, signal),
    enabled: typeof charterId === 'number' && charterId > 0,
    staleTime: 1000 * 60 * 10,
  });
}

export function useTrips(charterId: number | null) {
  return useQuery({
    queryKey: ['charter', charterId, 'trips'],
    queryFn: ({ signal }) => fetchTrips(charterId as number, signal),
    enabled: typeof charterId === 'number' && charterId > 0,
    staleTime: 1000 * 60 * 5,
  });
}

export function useAvailability(params: {
  charterId: number;
  date: string | null;
  groupSize: number;
}) {
  const { charterId, date, groupSize } = params;
  return useQuery({
    queryKey: ['availability', charterId, date, groupSize],
    queryFn: ({ signal }) =>
      fetchAvailability({ charterId, date: date as string, groupSize }, signal),
    enabled: date !== null && groupSize > 0 && charterId > 0,
  });
}
