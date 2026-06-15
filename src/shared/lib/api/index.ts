/**
 * API Module - Central export for all API services
 */

export { API_BASE_URL, API_VERSION, API_ENDPOINTS, apiFetch, ApiError } from './client';
export type { ApiErrorResponse } from './client';

export {
  registerUser,
  loginUser,
  getErrorMessage,
  parseValidationErrors,
  isConflictError,
  isValidationError,
  isUnauthorizedError,
  isForbiddenError,
} from './auth';
export type {
  RegisterRequest,
  RegisterResponse,
  LoginRequest,
  LoginResponse,
  FieldError,
  ValidationErrorDetails,
  ConflictErrorDetails,
  FormattedValidationError,
} from './auth';