/**
 * Token Storage Utilities
 * Handles secure storage and retrieval of JWT tokens
 */

const TOKEN_KEY = 'cek_loker_token';
const TOKEN_TYPE_KEY = 'cek_loker_token_type';

/**
 * Get the stored JWT token
 */
export function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(TOKEN_KEY);
}

/**
 * Get the stored token type
 */
export function getTokenType(): string {
  if (typeof window === 'undefined') return 'Bearer';
  return localStorage.getItem(TOKEN_TYPE_KEY) || 'Bearer';
}

/**
 * Store the JWT token and token type
 */
export function setToken(token: string, tokenType: string = 'Bearer'): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(TOKEN_TYPE_KEY, tokenType);
}

/**
 * Remove the stored JWT token
 */
export function removeToken(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(TOKEN_TYPE_KEY);
}

/**
 * Get the full authorization header value
 */
export function getAuthHeader(): string | null {
  const token = getToken();
  const tokenType = getTokenType();
  if (!token) return null;
  return `${tokenType} ${token}`;
}

/**
 * Check if user is authenticated
 */
export function isAuthenticated(): boolean {
  return !!getToken();
}