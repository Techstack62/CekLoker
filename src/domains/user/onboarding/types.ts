// Type definitions for onboarding domain

export type PreferenceData = {
  field: string;
  level: string;
  type: string;
  loc: string;
  edu: string;
  size: string;
  city: string;
  salMin: number;
  salMax: number;
};

export type OnboardingData = {
  preferences: PreferenceData;
};

export type OnboardingUser = {
  name: string;
  email: string;
  password: string;
};

export type SignInData = {
  email: string;
  password: string;
};

export type AuthResponse = {
  success: boolean;
  token?: string;
  user?: {
    id: string;
    name: string;
    email: string;
  };
  message?: string;
};

export type OnboardingResponse = {
  success: boolean;
  preferences?: PreferenceData;
  message?: string;
};

export type OnboardingFormState = {
  currentStep: number;
  data: OnboardingData;
  isLoading: boolean;
  error: string | null;
};

export type OnboardingActions = {
  goNext: () => void;
  goBack: () => void;
  updatePreferences: (prefs: Partial<PreferenceData>) => void;
  submitOnboarding: () => Promise<void>;
  signIn: (data: SignInData) => Promise<AuthResponse>;
  signUp: (user: OnboardingUser, preferences: PreferenceData) => Promise<AuthResponse>;
  reset: () => void;
};