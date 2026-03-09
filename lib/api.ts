/**
 * Server-side API utilities for Next.js API routes
 * These routes act as proxies to Laravel backend
 */

const LARAVEL_API_URL = process.env.LARAVEL_API_URL || 'http://localhost:8000/api';

export async function fetchFromLaravel(
  endpoint: string,
  options: RequestInit = {},
  token?: string
) {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(`${LARAVEL_API_URL}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Request failed' }));
      throw new Error(error.message || error.error || 'Request failed');
    }

    return response.json();
  } catch (error: any) {
    // Handle connection errors gracefully
    if (error.code === 'ECONNREFUSED' || error.message?.includes('fetch failed')) {
      throw new Error('Laravel backend is not running. Please start the Laravel server on http://localhost:8000');
    }
    throw error;
  }
}

export function getTokenFromRequest(request: Request): string | null {
  const authHeader = request.headers.get('authorization');
  if (authHeader?.startsWith('Bearer ')) {
    return authHeader.substring(7);
  }
  return null;
}
