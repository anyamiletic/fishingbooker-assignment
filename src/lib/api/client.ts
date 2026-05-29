// anja: i would not hard-code the API base url in a non-POC project
const BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL || 'https://fishingbooker.com/api/proxy/';

if (!BASE_URL) {
  throw new Error('EXPO_PUBLIC_API_BASE_URL is not defined');
}

type Envelope<T> = { data: T; code: number };

export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
    this.name = 'ApiError';
  }
}

export async function apiGet<T>(path: string, signal?: AbortSignal): Promise<T> {
  const url = `${BASE_URL}${path}`;
  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new ApiError(response.status, `Request failed: ${response.status} ${url}`);
  }
  const payload = (await response.json()) as Envelope<T>;
  return payload.data;
}
