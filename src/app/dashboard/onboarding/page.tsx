"use client";

import OnboardingView from "../../../domains/user/onboarding/components/OnboardingView";
import { useOnboarding } from "../../../domains/user/onboarding/onboarding.hooks";

export default function OnboardingPage() {
  const {
    isLoading,
    isSubmitting,
    error,
    success,
    handleSignIn,
    handleSignUp,
    handleSkip,
  } = useOnboarding();

  const onSignIn = (email: string, password: string) => {
    handleSignIn({ email, password });
  };

  const onSignUp = (name: string, email: string, password: string, preferences: Parameters<typeof handleSignUp>[1]) => {
    handleSignUp({ name, email, password }, preferences);
  };

  const onSkip = () => {
    handleSkip();
  };

  return (
    <OnboardingView
      onSignIn={onSignIn}
      onSignUp={onSignUp}
      onSkip={onSkip}
      isLoading={isLoading || isSubmitting}
      error={error}
      success={success}
    />
  );
}
