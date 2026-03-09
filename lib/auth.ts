/**
 * Auth utilities - Token verification for client-side
 * All authentication logic is handled by Laravel backend
 */

import { AuthUser } from '@/types';

export function verifyToken(token: string): AuthUser | null {
  try {
    // Decode JWT token (without verification for client-side)
    // In production, you might want to verify with Laravel API
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonPayload) as AuthUser;
  } catch (error) {
    return null;
  }
}

// All other auth functions (hashPassword, verifyPassword, etc.) are handled by Laravel backend
