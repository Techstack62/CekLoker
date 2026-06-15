/**
 * Authentication Service
 * Handles user authentication API calls
 */

import { API_ENDPOINTS, apiFetch, ApiError } from './client';

// ============================================================
// Type Definitions
// ============================================================

/**
 * Register Request Payload
 */
export interface RegisterRequest {
  email: string;
  is_active?: boolean;
  full_name: string;
  password: string;
}

/**
 * Register Success Response
 */
export interface RegisterResponse {
  email: string;
  is_active: boolean;
  full_name: string;
  id: number;
  profile_image: string | null;
  username: string | null;
}

/**
 * Login Request Payload
 */
export interface LoginRequest {
  email: string;
  password: string;
}

/**
 * Login Success Response
 */
export interface LoginResponse {
  access_token: string;
  token_type: string;
}

/**
 * Field Validation Error
 */
export interface FieldError {
  field: string;
  message: string;
}

/**
 * Validation Error Details
 */
export interface ValidationErrorDetails {
  field_errors: FieldError[];
}

/**
 * Conflict Error Details (for duplicate email)
 */
export interface ConflictErrorDetails {
  existing_resource?: string;
}

// ============================================================
// Auth Service Functions
// ============================================================

/**
 * Register a new user account
 */
export async function registerUser(data: RegisterRequest): Promise<RegisterResponse> {
  return apiFetch<RegisterResponse>(API_ENDPOINTS.REGISTER, {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

/**
 * Login user and get JWT token
 */
export async function loginUser(data: LoginRequest): Promise<LoginResponse> {
  return apiFetch<LoginResponse>(API_ENDPOINTS.LOGIN, {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

// ============================================================
// Error Message Helpers
// ============================================================

function getFieldLabel(field: string): string {
  const fieldLabels: Record<string, string> = {
    'body.email': 'Email',
    'body.full_name': 'Nama Lengkap',
    'body.password': 'Kata Sandi',
    'body.is_active': 'Status Aktif',
    'email': 'Email',
    'full_name': 'Nama Lengkap',
    'password': 'Kata Sandi',
    'is_active': 'Status Aktif',
  };
  return fieldLabels[field] || field;
}

function getFieldErrorMessage(message: string): string {
  if (message.includes('value is not a valid email') || message.includes('email')) {
    return 'Format email tidak valid';
  }
  if (message.includes('password') && message.includes('too short')) {
    return 'Minimal 8 karakter';
  }
  if (message.includes('password') && message.includes('string')) {
    return 'Kata sandi harus berupa teks';
  }
  if (message.includes('field required') || message.includes('missing')) {
    return 'Field ini wajib diisi';
  }
  return message
    .replace(/^value /, '')
    .replace(/^string /, '')
    .replace(/^Field required$/, 'Field ini wajib diisi')
    .replace(/\.$/, '');
}

export interface FormattedValidationError {
  field: string;
  message: string;
}

export function parseValidationErrors(error: ApiError): FormattedValidationError[] | null {
  if (error.errorType === 'VALIDATION_ERROR' && error.details) {
    const validationDetails = error.details as unknown as ValidationErrorDetails;
    if (validationDetails.field_errors && validationDetails.field_errors.length > 0) {
      return validationDetails.field_errors.map((fe) => ({
        field: getFieldLabel(fe.field),
        message: getFieldErrorMessage(fe.message),
      }));
    }
  }
  return null;
}

export function getErrorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    return error.message;
  }
  if (error instanceof Error) {
    return error.message;
  }
  return 'Terjadi kesalahan yang tidak terduga. Silakan coba lagi.';
}

export function isConflictError(error: ApiError): boolean {
  return error.statusCode === 409;
}

export function isValidationError(error: ApiError): boolean {
  return error.statusCode === 422;
}

export function isUnauthorizedError(error: ApiError): boolean {
  return error.statusCode === 401;
}

export function isForbiddenError(error: ApiError): boolean {
  return error.statusCode === 403;
}