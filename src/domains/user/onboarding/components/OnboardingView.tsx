"use client";

import { useState } from "react";
import IntroductionScreen from "./IntroductionScreen";
import PreferenceForm from "./PreferenceForm";
import AccountSetup from "./AccountSetup";

export type PreferenceDataView = {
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
  preferences: PreferenceDataView;
};

const TOTAL_STEPS = 3;

interface OnboardingViewProps {
  onComplete?: (data: OnboardingData) => void;
  onSignIn?: (email: string, password: string) => void;
  onSignUp?: (name: string, email: string, password: string, preferences: PreferenceDataView) => void;
  onSkip?: () => void;
  isLoading?: boolean;
  error?: string | null;
  success?: string | null;
}

export default function OnboardingView({
  onComplete,
  onSignIn,
  onSignUp,
  onSkip,
  isLoading = false,
  error = null,
  success = null,
}: OnboardingViewProps) {
  const [currentStep, setCurrentStep] = useState(1);

  const [data, setData] = useState<OnboardingData>({
    preferences: {
      field: "",
      level: "",
      type: "",
      loc: "",
      edu: "",
      size: "",
      city: "",
      salMin: 5,
      salMax: 15,
    },
  });

  const [signInData, setSignInData] = useState({ email: "", password: "" });
  const [signUpData, setSignUpData] = useState({ name: "", email: "", password: "" });

  // Guard to prevent double submissions
  const [isSubmittingLocal, setIsSubmittingLocal] = useState(false);

  const goNext = () => setCurrentStep((s) => Math.min(s + 1, TOTAL_STEPS));
  const goBack = () => setCurrentStep((s) => Math.max(s - 1, 1));

  const updatePreferences = (prefs: Partial<PreferenceDataView>) => {
    setData((d) => ({
      ...d,
      preferences: { ...d.preferences, ...prefs },
    }));
  };

  const handleSignIn = () => {
    if (onSignIn && !isLoading && !isSubmittingLocal) {
      onSignIn(signInData.email, signInData.password);
    }
  };

  const handleSignUp = () => {
    if (onSignUp && !isLoading && !isSubmittingLocal) {
      setIsSubmittingLocal(true);
      onSignUp(signUpData.name, signUpData.email, signUpData.password, data.preferences);
      // Reset local guard after a delay (in case parent doesn't update isLoading fast enough)
      setTimeout(() => setIsSubmittingLocal(false), 2000);
    }
  };

  const handleSkip = () => {
    if (onSkip) {
      onSkip();
    } else if (onComplete) {
      onComplete(data);
    }
  };

  const handleSignInChange = (field: "email" | "password", value: string) => {
    setSignInData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSignUpChange = (field: "name" | "email" | "password", value: string) => {
    setSignUpData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="relative min-h-screen overflow-hidden text-white bg-[#020617]">
      <div className="absolute inset-0 bg-gradient-to-br from-[#020617] via-[#020617] to-[#041018]" />
      <div className="pointer-events-none absolute -top-40 -left-40 w-[500px] h-[500px] bg-emerald-400/20 rounded-full blur-[120px]" />
      <div className="pointer-events-none absolute top-[40%] -right-40 w-[450px] h-[450px] bg-blue-400/20 rounded-full blur-[120px]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(16,185,129,0.08),transparent_60%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[300px] bg-gradient-to-b from-white/[0.04] to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(0,0,0,0.4))]" />

      <header className="relative z-20 flex items-center justify-between px-8 py-5 mx-auto max-w-7xl">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-emerald-400">
            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6A11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623c5.176-1.332 9-6.03 9-11.622c0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
              />
            </svg>
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-base font-semibold text-white">CekLoker</span>
            <span className="text-[11px] text-white/50">Aman dari penipuan</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {[1, 2, 3].map((step) => (
            <div
              key={step}
              className={`h-2 rounded-full transition-all duration-500 ${
                step === currentStep
                  ? "w-8 bg-emerald-400"
                  : step < currentStep
                  ? "w-2 bg-emerald-400/60"
                  : "w-2 bg-white/20"
              }`}
            />
          ))}
          <span className="ml-2 text-xs text-white/40">
            {currentStep}/{TOTAL_STEPS}
          </span>
        </div>

        <button className="text-xs text-white/40 hover:text-white/70 transition">
          Butuh bantuan?
        </button>
      </header>

      <main className="relative z-10 mx-auto max-w-7xl px-8 pb-20 pt-4">
        {currentStep === 1 && <IntroductionScreen onNext={goNext} />}
        {currentStep === 2 && (
          <PreferenceForm
            preferences={data.preferences}
            onChange={updatePreferences}
            onNext={goNext}
            onBack={goBack}
          />
        )}
        {currentStep === 3 && (
          <AccountSetup
            onBack={goBack}
            preferences={data.preferences}
            onSignIn={handleSignIn}
            onSignUp={handleSignUp}
            onSkip={handleSkip}
            signInData={signInData}
            signUpData={signUpData}
            onSignInChange={handleSignInChange}
            onSignUpChange={handleSignUpChange}
            isLoading={isLoading}
            error={error}
            success={success}
          />
        )}
      </main>
    </div>
  );
}
