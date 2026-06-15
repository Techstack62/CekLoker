// Onboarding service - API calls for user authentication and preferences
import { 
  loginUser, 
  registerUser, 
  ApiError, 
  getErrorMessage, 
  parseValidationErrors,
  isUnauthorizedError,
  isForbiddenError,
  isConflictError,
  type LoginRequest,
  type RegisterRequest
} from '../../../shared/lib/api';
import { setToken } from '../../../shared/lib/auth/token-storage';
import type { PreferenceData, OnboardingUser, SignInData, AuthResponse, OnboardingResponse } from './types';

class OnboardingService {
  /**
   * Sign in with email and password
   */
  async signIn(data: SignInData): Promise<AuthResponse> {
    try {
      const response = await loginUser(data as LoginRequest);
      setToken(response.access_token, response.token_type);
      return {
        success: true,
        token: response.access_token,
        message: 'Login berhasil'
      };
    } catch (error) {
      if (error instanceof ApiError) {
        if (isUnauthorizedError(error)) {
          return { success: false, message: 'Email atau kata sandi salah' };
        }
        if (isForbiddenError(error)) {
          return { success: false, message: 'Akun tidak aktif. Silakan hubungi administrator' };
        }
        const formattedErrors = parseValidationErrors(error);
        if (formattedErrors && formattedErrors.length > 0) {
          const errorMessages = formattedErrors
            .map((e) => `- ${e.field}: ${e.message}`)
            .join('\n');
          return { success: false, message: errorMessages };
        }
        return { success: false, message: error.message };
      }
      return { success: false, message: getErrorMessage(error) };
    }
  }

  /**
   * Sign up with user data and preferences
   */
  async signUp(user: OnboardingUser, preferences: PreferenceData): Promise<AuthResponse> {
    void preferences;

    try {
      const registerData: RegisterRequest = {
        email: user.email,
        full_name: user.name,
        password: user.password,
        is_active: true,
      };
      await registerUser(registerData);
      
      // After successful registration, log in the user
      const loginData: LoginRequest = {
        email: user.email,
        password: user.password,
      };
      const response = await loginUser(loginData);
      setToken(response.access_token, response.token_type);
      
      return {
        success: true,
        token: response.access_token,
        message: 'Akun berhasil dibuat'
      };
    } catch (error) {
      if (error instanceof ApiError) {
        if (isConflictError(error)) {
          return { success: false, message: 'Email sudah terdaftar. Silakan gunakan email lain.' };
        }
        const formattedErrors = parseValidationErrors(error);
        if (formattedErrors && formattedErrors.length > 0) {
          const errorMessages = formattedErrors
            .map((e) => `- ${e.field}: ${e.message}`)
            .join('\n');
          return { success: false, message: errorMessages };
        }
        return { success: false, message: error.message };
      }
      return { success: false, message: getErrorMessage(error) };
    }
  }

  /**
   * Complete onboarding without account (skip)
   */
  async completeOnboarding(preferences: PreferenceData): Promise<OnboardingResponse> {
    try {
      // For skip flow, we just return success since no API call is needed
      // The preferences are stored locally
      return {
        success: true,
        preferences,
        message: 'Onboarding selesai'
      };
    } catch (error) {
      return {
        success: false,
        message: error instanceof Error ? error.message : 'Failed to complete onboarding',
      };
    }
  }
}

const onboardingService = new OnboardingService();

export default onboardingService;
