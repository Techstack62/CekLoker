/**
 * API Client Configuration
 * Base configuration for connecting to CekLoker Backend API
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://cekloker-backend.onrender.com/';
const API_VERSION = '/api/v1';

export const API_ENDPOINTS = {
  // Auth
  REGISTER: `${API_BASE_URL}${API_VERSION}/auth/register`,
  LOGIN: `${API_BASE_URL}${API_VERSION}/auth/login`,
  
  // Jobs
  JOBS_CHECK: `${API_BASE_URL}${API_VERSION}/jobs/check`,
  JOBS_RECOMMENDATION: `${API_BASE_URL}${API_VERSION}/jobs/recommendation`,
  
  // User
  USER_PROFILE: `${API_BASE_URL}${API_VERSION}/user/profile`,
} as const;

export { API_BASE_URL, API_VERSION };

/**
 * API Error Response Interface
 */
export interface ApiErrorResponse {
  error: string;
  message: string;
  details?: Record<string, unknown>;
  timestamp: string;
}

/**
 * Generic API Error class
 */
export class ApiError extends Error {
  statusCode: number;
  errorType: string;
  details?: Record<string, unknown>;
  timestamp: string;

  constructor(
    message: string,
    statusCode: number,
    errorType: string,
    details?: Record<string, unknown>,
    timestamp?: string
  ) {
    super(message);
    this.name = 'ApiError';
    this.statusCode = statusCode;
    this.errorType = errorType;
    this.details = details;
    this.timestamp = timestamp || new Date().toISOString();
  }

  static fromResponse(response: ApiErrorResponse, statusCode: number): ApiError {
    return new ApiError(
      response.message,
      statusCode,
      response.error,
      response.details,
      response.timestamp
    );
  }
}

/**
 * Fetch wrapper with error handling
 */
export async function apiFetch<T>(
  url: string,
  options?: RequestInit
): Promise<T> {
  const defaultHeaders: HeadersInit = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  };

  const response = await fetch(url, {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options?.headers,
    },
  });

  // Get response text first to handle empty responses
  const responseText = await response.text();

  // If response is empty, create error response
  if (!responseText || !responseText.trim()) {
    if (!response.ok) {
      throw new ApiError(
        `Request failed with status ${response.status}`,
        response.status,
        'UNKNOWN_ERROR',
        {},
        new Date().toISOString()
      );
    }
    // Empty but OK response - return empty object    return {} as T;
  }

  // Parse JSON
  let data: ApiErrorResponse;
  try {
    data = JSON.parse(responseText);
  } catch (parseError) {
    // If JSON parsing fails, create error with raw text
    if (!response.ok) {
      throw new ApiError(
        `Request failed: ${responseText.substring(0, 200)}`,
        response.status,
        'PARSE_ERROR',
        { rawResponse: responseText },
        new Date().toISOString()
      );
    }
    throw new ApiError(
      'Invalid JSON response from server',
      response.status,
      'PARSE_ERROR',
      {},
      new Date().toISOString()
    );
  }

  if (!response.ok) {
    throw ApiError.fromResponse(data, response.status);
  }

  return data as T;
}
