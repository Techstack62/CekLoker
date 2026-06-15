// Hooks for onboarding domain
"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import OnboardingService from "./onboarding.service";
import type {
  PreferenceData,
  OnboardingData,
  OnboardingUser,
  SignInData,
} from "./types";

const TOTAL_STEPS = 3;

const DEFAULT_PREFERENCES: PreferenceData = {
  field: "",
  level: "",
  type: "",
  loc: "",
  edu: "",
  size: "",
  city: "",
  salMin: 5,
  salMax: 15,
};

const DEFAULT_ONBOARDING_DATA: OnboardingData = {
  preferences: DEFAULT_PREFERENCES,
};

export function useOnboarding() {
  const router = useRouter();

  // Step management
  const [currentStep, setCurrentStep] = useState(1);

  // Form data
  const [data, setData] = useState<OnboardingData>(DEFAULT_ONBOARDING_DATA);

  // Loading states
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Error state
  const [error, setError] = useState<string | null>(null);

  // Success state
  const [success, setSuccess] = useState<string | null>(null);

  // Sign in state
  const [signInData, setSignInData] = useState<SignInData>({
    email: "",
    password: "",
  });

  // Sign up state
  const [signUpData, setSignUpData] = useState<OnboardingUser>({
    name: "",
    email: "",
    password: "",
  });

  // Navigation
  const goNext = useCallback(() => {
    setCurrentStep((prev) => Math.min(prev + 1, TOTAL_STEPS));
  }, []);

  const goBack = useCallback(() => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  }, []);

  // Update preferences
  const updatePreferences = useCallback((prefs: Partial<PreferenceData>) => {
    setData((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, ...prefs },
    }));
  }, []);

  // Update sign in data
  const updateSignInData = useCallback((field: keyof SignInData, value: string) => {
    setSignInData((prev) => ({ ...prev, [field]: value }));
  }, []);

  // Update sign up data
  const updateSignUpData = useCallback((field: keyof OnboardingUser, value: string) => {
    setSignUpData((prev) => ({ ...prev, [field]: value }));
  }, []);

  // Calculate profile completion percentage
  const getCompletionPercentage = useCallback(() => {
    const prefFilled = [
      data.preferences.field,
      data.preferences.level,
      data.preferences.type,
      data.preferences.loc,
      data.preferences.city,
      data.preferences.edu,
    ].filter(Boolean).length;

    const formFilled = [signUpData.name, signUpData.email, signUpData.password].filter(Boolean).length;

    return Math.round(((prefFilled + formFilled) / 9) * 100);
  }, [data.preferences, signUpData]);

  // Calculate preferences completion
  const getPreferencesCompletion = useCallback(() => {
    const values = [
      data.preferences.field,
      data.preferences.level,
      data.preferences.type,
      data.preferences.loc,
      data.preferences.city,
      data.preferences.edu,
    ];
    const filled = values.filter(Boolean).length;
    return Math.round((filled / 6) * 100);
  }, [data.preferences]);

  // Check if can proceed to next step
  const canProceedFromStep2 = useCallback(() => {
    const values = [
      data.preferences.field,
      data.preferences.level,
      data.preferences.type,
      data.preferences.loc,
      data.preferences.edu,
      data.preferences.city,
    ];
    return values.filter(Boolean).length >= 3;
  }, [data.preferences]);

  // Sign in handler
  const handleSignIn = useCallback(async (payload?: SignInData) => {
    setIsLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const response = await OnboardingService.signIn(payload ?? signInData);

      if (response.success && response.token) {
        if (response.user) {
          localStorage.setItem("user", JSON.stringify(response.user));
        }
        setSuccess("Login berhasil! Mengalihkan ke dashboard...");
        setTimeout(() => {
          router.push("/dashboard/home");
        }, 1000);
      } else {
        setError(response.message || "Sign in failed");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsLoading(false);
    }
  }, [signInData, router]);

  // Sign up handler
  const handleSignUp = useCallback(async (user?: OnboardingUser, preferences?: PreferenceData) => {
    setIsSubmitting(true);
    setError(null);
    setSuccess(null);

    try {
      const response = await OnboardingService.signUp(
        user ?? signUpData,
        preferences ?? data.preferences
      );

      if (response.success && response.token) {
        if (response.user) {
          localStorage.setItem("user", JSON.stringify(response.user));
        }
        setSuccess("Akun berhasil dibuat! Mengalihkan ke dashboard...");
        setTimeout(() => {
          router.push("/dashboard/home");
        }, 1000);
      } else {
        setError(response.message || "Sign up failed");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsSubmitting(false);
    }
  }, [signUpData, data.preferences, router]);

  // Complete onboarding without account (skip)
  const handleSkip = useCallback(async () => {
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await OnboardingService.completeOnboarding(data.preferences);

      if (response.success) {
        router.push("/dashboard/home");
      } else {
        setError(response.message || "Failed to complete onboarding");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsSubmitting(false);
    }
  }, [data.preferences, router]);

  // Reset onboarding state
  const reset = useCallback(() => {
    setCurrentStep(1);
    setData(DEFAULT_ONBOARDING_DATA);
    setSignInData({ email: "", password: "" });
    setSignUpData({ name: "", email: "", password: "" });
    setError(null);
    setSuccess(null);
    setIsLoading(false);
    setIsSubmitting(false);
  }, []);

  // Clear error
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  // Clear success
  const clearSuccess = useCallback(() => {
    setSuccess(null);
  }, []);

  return {
    // State
    currentStep,
    data,
    isLoading,
    isSubmitting,
    error,
    success,
    signInData,
    signUpData,
    totalSteps: TOTAL_STEPS,

    // Computed
    getCompletionPercentage,
    getPreferencesCompletion,
    canProceedFromStep2,

    // Actions
    goNext,
    goBack,
    updatePreferences,
    updateSignInData,
    updateSignUpData,
    handleSignIn,
    handleSignUp,
    handleSkip,
    reset,
    clearError,
    clearSuccess,
  };
}

export default useOnboarding;