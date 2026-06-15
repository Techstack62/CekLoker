"use client";

import React, { createContext, useContext, useState, useCallback } from 'react';
import { setToken, removeToken, getToken } from './token-storage';
import { 
  loginUser,
  type LoginRequest, 
  ApiError, 
  getErrorMessage,
  parseValidationErrors,
  isUnauthorizedError,
  isForbiddenError 
} from '../api';

interface AuthContextType {
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (data: LoginRequest) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  token: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setTokenState] = useState<string | null>(() => getToken());
  const [isLoading, setIsLoading] = useState(false);

  const login = useCallback(async (data: LoginRequest) => {
    try {
      const response = await loginUser(data);
      setToken(response.access_token, response.token_type);
      setTokenState(response.access_token);
      return { success: true };
    } catch (error) {
      if (error instanceof ApiError) {
        if (isUnauthorizedError(error)) {
          return { success: false, error: 'Email atau kata sandi salah' };
        }
        if (isForbiddenError(error)) {
          return { success: false, error: 'Akun tidak aktif. Silakan hubungi administrator' };
        }
        const formattedErrors = parseValidationErrors(error);
        if (formattedErrors && formattedErrors.length > 0) {
          const errorMessages = formattedErrors
            .map((e: { field: string; message: string }) => `• ${e.field}: ${e.message}`)
            .join('\n');
          return { success: false, error: errorMessages };
        }
        return { success: false, error: error.message };
      }
      return { success: false, error: getErrorMessage(error) };
    }
  }, []);

  const logout = useCallback(() => {
    removeToken();
    setTokenState(null);
  }, []);

  return (
    <AuthContext.Provider value={{ isAuthenticated: !!token, isLoading, login, logout, token }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}