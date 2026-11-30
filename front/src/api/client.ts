import type { AuthResponse, MeResponse, Review, ReviewInput } from './types';

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

export class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

function getErrorMessage(data: unknown): string {
  if (data && typeof data === 'object' && 'error' in data) {
    const error = (data as { error?: unknown }).error;
    if (typeof error === 'string' && error.trim()) {
      return error;
    }
  }

  return 'Ошибка запроса';
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const headers = new Headers(init?.headers);
  if (!headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  let response: Response;

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      credentials: 'include',
      ...init,
      headers,
    });
  } catch {
    throw new ApiError(0, 'Ошибка сети. Попробуйте позже.');
  }

  const text = await response.text();
  let data: unknown = null;

  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = null;
    }
  }

  if (!response.ok) {
    throw new ApiError(response.status, getErrorMessage(data));
  }

  return data as T;
}

export const getReviews = () => request<Review[]>('/api/reviews');

export const createReview = (review: ReviewInput) =>
  request<Review>('/api/reviews', {
    method: 'POST',
    body: JSON.stringify(review),
  });

export const updateReview = (id: number, review: ReviewInput) =>
  request<Review>(`/api/reviews/${id}`, {
    method: 'PUT',
    body: JSON.stringify(review),
  });

export const deleteReview = async (id: number) => {
  await request<unknown>(`/api/reviews/${id}`, { method: 'DELETE' });
};

export const login = (mail: string, password: string) =>
  request<AuthResponse>('/api/login', {
    method: 'POST',
    body: JSON.stringify({ mail, password }),
  });

export const register = (nickname: string, mail: string, password: string) =>
  request<AuthResponse>('/api/register', {
    method: 'POST',
    body: JSON.stringify({ nickname, mail, password }),
  });

export const logout = () => request<{ message: string }>('/api/logout', { method: 'POST' });

export const getMe = () => request<MeResponse>('/api/me');
