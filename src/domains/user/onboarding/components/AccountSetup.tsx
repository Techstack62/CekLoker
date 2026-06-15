"use client";

import { useState } from "react";
import type { PreferenceData } from "../types";
import { getInitials, maskEmail, getProfileStatusLabel, generatePreferenceChips } from "../onboarding.logic";

type Props = {
  onBack: () => void;
  preferences: PreferenceData;
  onSignIn: () => void;
  onSignUp: () => void;
  onSkip: () => void;
  signInData: { email: string; password: string };
  signUpData: { name: string; email: string; password: string };
  onSignInChange: (field: "email" | "password", value: string) => void;
  onSignUpChange: (field: "name" | "email" | "password", value: string) => void;
  isLoading: boolean;
  error: string | null;
  success: string | null;
};

// ── Icons ──────────────────────────────────────────────────────────────

const GoogleIcon = () => (
  <svg viewBox="0 0 48 48" className="h-[17px] w-[17px]">
    <path fill="#4285F4" d="M45.52 24.56c0-1.56-.14-3.06-.4-4.5H24v8.51h12.09c-.52 2.8-2.1 5.17-4.48 6.76v5.62h7.26c4.25-3.91 6.65-9.68 6.65-16.39z"/>
    <path fill="#34A853" d="M24 46c6.48 0 11.92-2.15 15.88-5.81l-7.26-5.62c-2.01 1.35-4.58 2.15-8.62 2.15-6.62 0-12.23-4.47-14.23-10.47H2.27v5.81C6.21 40.84 14.5 46 24 46z"/>
    <path fill="#FBBC05" d="M9.77 26.25c-.51-1.5-.8-3.1-.8-4.75s.29-3.25.8-4.75v-5.81H2.27C.82 14.16 0 18.98 0 24s.82 9.84 2.27 13.06l7.5-5.81z"/>
    <path fill="#EA4335" d="M24 9.52c3.73 0 7.08 1.28 9.71 3.8l7.28-7.28C36.9 2.14 31.46 0 24 0 14.5 0 6.21 5.16 2.27 12.94l7.5 5.81C11.77 13.99 17.38 9.52 24 9.52z"/>
  </svg>
);

const AppleIcon = () => (
  <svg viewBox="0 0 24 24" className="h-[17px] w-[17px] fill-white">
    <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701z"/>
  </svg>
);

const EyeOpenIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className="h-4 w-4">
    <path strokeLinecap="round" strokeLinejoin="round" d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);

const EyeClosedIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className="h-4 w-4">
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/>
    <line x1="1" y1="1" x2="23" y2="23" strokeLinecap="round"/>
  </svg>
);

// ── Social button ─────────────────────────────────────────────────────

function SocialBtn({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <button
      type="button"
      className="group relative flex flex-1 items-center justify-center gap-2.5 rounded-xl border border-white/[0.09] bg-white/[0.04]
        px-4 py-3 text-[12.5px] font-medium text-white/70 transition-all duration-200
        hover:border-white/20 hover:bg-white/[0.08] hover:text-white active:scale-[.97] overflow-hidden"
    >
      <span className="pointer-events-none absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(255,255,255,0.04), transparent 70%)" }} />
      {icon}
      <span>{label}</span>
    </button>
  );
}

// ── Input field ───────────────────────────────────────────────────────

type InputFieldProps = {
  id: string;
  label: string;
  type: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  icon: React.ReactNode;
  rightEl?: React.ReactNode;
  error?: string;
};

function InputField({ id, label, type, placeholder, value, onChange, icon, rightEl, error }: InputFieldProps) {
  const [focused, setFocused] = useState(false);
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-[11.5px] font-medium text-white/45 tracking-wide">
        {label}
      </label>
      <div className={`relative flex items-center rounded-xl border transition-all duration-200
        ${focused
          ? "border-violet-400/50 bg-violet-400/[0.05] shadow-[0_0_0_3px_rgba(167,139,250,0.08)]"
          : error
          ? "border-red-400/40 bg-red-400/[0.04]"
          : "border-white/[0.09] bg-white/[0.04] hover:border-white/[0.15]"
        }`}
      >
        <span className={`absolute left-3.5 transition-colors duration-200 ${focused ? "text-violet-400" : "text-white/25"}`}>
          {icon}
        </span>
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="w-full bg-transparent pl-10 pr-4 py-3 text-[13px] text-white placeholder-white/20 outline-none"
        />
        {rightEl && <span className="absolute right-3.5">{rightEl}</span>}
      </div>
      {error && <p className="text-[11px] text-red-400/80">{error}</p>}
    </div>
  );
}

// ── Password strength ─────────────────────────────────────────────────

function PasswordStrength({ password }: { password: string }) {
  if (!password) return null;
  const checks = [
    password.length >= 8,
    /[A-Z]/.test(password),
    /[0-9]/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ];
  const score = checks.filter(Boolean).length;
  const labels = ["", "Lemah", "Cukup", "Kuat", "Sangat Kuat"];
  const colors = ["", "bg-red-400", "bg-amber-400", "bg-emerald-400", "bg-emerald-400"];
  const textColors = ["", "text-red-400", "text-amber-400", "text-emerald-400", "text-emerald-400"];
  return (
    <div className="flex flex-col gap-1.5 mt-0.5">
      <div className="flex gap-1">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-300
            ${i <= score ? colors[score] : "bg-white/[0.07]"}`} />
        ))}
      </div>
      <p className={`text-[10.5px] font-medium ${textColors[score]}`}>
        Kekuatan kata sandi: {labels[score]}
      </p>
    </div>
  );
}

// ── Preference chip ───────────────────────────────────────────────────

function PrefChip({ icon, label }: { icon: string; label: string }) {
  return (
    <div className="flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-white/[0.03]
      px-2.5 py-1.5 transition-all duration-200">
      <span className="text-[12px]">{icon}</span>
      <span className="text-[11px] text-white/50 leading-none truncate max-w-[100px]">{label}</span>
    </div>
  );
}

// ── Avatar with progress ring ─────────────────────────────────────────

function AvatarRing({ name, pct }: { name: string; pct: number }) {
  const initials = getInitials(name);

  const R = 42;
  const C = 2 * Math.PI * R;
  const arc = C - (pct / 100) * C;
  const isComplete = pct === 100;

  return (
    <div className="relative flex items-center justify-center w-[100px] h-[100px]">
      {isComplete && (
        <div className="absolute inset-0 rounded-full bg-violet-500/20 blur-xl animate-pulse" />
      )}

      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full -rotate-90">
        <circle cx="50" cy="50" r={R} stroke="rgba(255,255,255,0.05)" strokeWidth="4" fill="none"/>
        <circle
          cx="50" cy="50" r={R}
          stroke="url(#violetRingGrad2)"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={arc}
          style={{ transition: "stroke-dashoffset 0.7s cubic-bezier(.4,0,.2,1)" }}
        />
        <defs>
          <linearGradient id="violetRingGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8b5cf6"/>
            <stop offset="100%" stopColor="#06b6d4"/>
          </linearGradient>
        </defs>
      </svg>

      <div className={`relative z-10 w-[78px] h-[78px] rounded-full flex items-center justify-center
        bg-gradient-to-br transition-all duration-500
        ${isComplete
          ? "from-violet-500/30 to-cyan-500/20 border-2 border-violet-400/40"
          : name
          ? "from-violet-500/20 to-slate-800 border border-violet-400/20"
          : "from-white/[0.04] to-white/[0.02] border border-white/[0.07]"
        }`}>
        {initials ? (
          <span className={`font-bold tracking-wide transition-all duration-300 select-none
            ${initials.length === 1 ? "text-[26px]" : "text-[20px]"}
            ${isComplete ? "text-violet-200" : "text-violet-300/80"}`}>
            {initials}
          </span>
        ) : (
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.15)"
            strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="8" r="4"/><path d="M6 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/>
          </svg>
        )}

        {isComplete && (
          <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-emerald-500
            flex items-center justify-center border-2 border-[#080d14]">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white"
              strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 6 9 17l-5-5"/>
            </svg>
          </div>
        )}
      </div>

      <div className="absolute -bottom-5 left-1/2 -translate-x-1/2">
        <span className="text-[10px] font-semibold text-white/30">
          {pct}%
        </span>
      </div>
    </div>
  );
}

// ── Preference recap card ─────────────────────────────────────────────

function PreferenceRecap({ preferences }: { preferences: PreferenceData }) {
  const { salMin, salMax } = preferences;
  const lo = Math.min(salMin, salMax);
  const hi = Math.max(salMin, salMax);

  const chips = generatePreferenceChips(preferences);
  const hasAny = chips.length > 0;

  return (
    <div className={`rounded-2xl border transition-all duration-500 overflow-hidden
      ${hasAny
        ? "border-violet-500/[0.15] bg-violet-500/[0.04]"
        : "border-white/[0.06] bg-white/[0.02]"}`}>

      <div className={`px-4 py-3 border-b flex items-center justify-between transition-all duration-500
        ${hasAny ? "border-violet-500/[0.1] bg-violet-500/[0.04]" : "border-white/[0.05]"}`}>
        <div className="flex items-center gap-2">
          <div className={`w-1.5 h-1.5 rounded-full transition-all duration-500
            ${hasAny ? "bg-violet-400 animate-pulse" : "bg-white/20"}`}/>
          <span className="text-[10px] font-semibold tracking-[0.12em] uppercase text-white/30">
            Preferensi dari step 2
          </span>
        </div>
        {hasAny && (
          <span className="text-[10px] text-violet-400/70 font-medium">
            {chips.length} terisi
          </span>
        )}
      </div>

      <div className="p-4">
        {hasAny ? (
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap gap-1.5">
              {chips.map((c) => (
                <PrefChip key={c.label} icon={c.icon} label={c.label} />
              ))}
            </div>

            <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05]">
              <span className="text-[12px]">💰</span>
              <span className="text-[11px] text-white/40">Ekspektasi gaji</span>
              <span className="ml-auto text-[12px] font-semibold text-emerald-400">
                Rp {lo}–{hi} jt/bln
              </span>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2 py-3 text-center">
            <span className="text-[22px]">📋</span>
            <p className="text-[11.5px] text-white/25 leading-relaxed">
              Data preferensi dari step 2<br />akan muncul di sini.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

// ── Main ──────────────────────────────────────────────────────────────

export default function AccountSetup({
  onBack,
  preferences,
  onSignIn,
  onSignUp,
  onSkip,
  signInData,
  signUpData,
  onSignInChange,
  onSignUpChange,
  isLoading,
  error,
  success,
}: Props) {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [siShowPass, setSiShowPass] = useState(false);
  const [suShowPass, setSuShowPass] = useState(false);
  const [agree, setAgree] = useState(false);

  const prefFilled = [
    preferences.field, preferences.level, preferences.type,
    preferences.loc, preferences.city, preferences.edu,
  ].filter(Boolean).length;
  const formFilled = [signUpData.name, signUpData.email, signUpData.password].filter(Boolean).length;
  const totalPct = mode === "signup"
    ? Math.round(((prefFilled + formFilled) / 9) * 100)
    : Math.round((prefFilled / 6) * 100);

  return (
    <div className="grid lg:grid-cols-[1fr_1fr] min-h-[600px] rounded-2xl overflow-hidden border border-white/[0.07] bg-[#080d14]">

      {/* LEFT PANEL */}
      <div className="relative flex flex-col justify-between p-9 border-r border-white/[0.05] overflow-hidden">

        <div className="pointer-events-none absolute -top-24 -left-24 h-[380px] w-[380px] rounded-full bg-violet-500/[0.08] blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-[260px] w-[260px] rounded-full bg-emerald-500/[0.05] blur-3xl" />

        <div className="relative z-10">

          {/* Back + step dots */}
          <div className="flex items-center justify-between mb-7">
            <button onClick={onBack}
              className="flex items-center gap-1.5 text-[11px] text-white/35 hover:text-white/65 transition-colors">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-3.5 w-3.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7"/>
              </svg>
              Kembali
            </button>
            <div className="flex items-center gap-1.5">
              <div className="h-[3px] w-4 rounded-full bg-white/[0.1]" />
              <div className="h-[3px] w-4 rounded-full bg-white/[0.1]" />
              <div className="h-[3px] w-7 rounded-full bg-violet-400" />
            </div>
          </div>

          {/* Badge */}
          <div className="flex items-center gap-2 mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-400 animate-pulse shrink-0" />
            <span className="text-[11px] font-medium tracking-widest uppercase text-white/30">
              Langkah 3 dari 3 · Akun
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-[26px] font-bold leading-snug text-slate-100 mb-2.5 tracking-tight">
            Satu langkah lagi
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-300 via-cyan-300 to-emerald-300">
              buat pengalaman penuh.
            </span>
          </h2>
          <p className="text-[13px] text-white/38 leading-relaxed mb-8 max-w-[290px]">
            Buat akun gratis untuk menyimpan riwayat analisis dan dapat rekomendasi yang makin tajam.
          </p>

          {/* Social login */}
          <div className="flex gap-2.5 mb-5">
            <SocialBtn icon={<GoogleIcon />} label="Google" />
            <SocialBtn icon={<AppleIcon />} label="Apple" />
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-5">
            <div className="flex-1 h-px bg-white/[0.06]" />
            <span className="text-[10px] text-white/20 tracking-widest uppercase">atau dengan email</span>
            <div className="flex-1 h-px bg-white/[0.06]" />
          </div>

          {/* Mode tab */}
          <div className="flex gap-1 rounded-xl border border-white/[0.07] bg-white/[0.03] p-1 mb-5">
            {(["signin", "signup"] as const).map((m) => (
              <button key={m} type="button" onClick={() => setMode(m)}
                className={`flex-1 rounded-lg py-2 text-[12.5px] font-semibold transition-all duration-200
                  ${mode === m
                    ? "bg-violet-500/80 text-white shadow-[0_2px_12px_rgba(139,92,246,0.3)]"
                    : "text-white/35 hover:text-white/55"}`}>
                {m === "signin" ? "Masuk" : "Daftar"}
              </button>
            ))}
          </div>

          {/* Error message */}
          {error && (
            <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-[12px] text-red-400">
              {error}
            </div>
          )}

          {/* Success message */}
          {success && (
            <div className="mb-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-[12px] text-emerald-400 flex items-center gap-2">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4 shrink-0">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              {success}
            </div>
          )}

          {/* SIGN IN FORM */}
          {mode === "signin" && (
            <div className="flex flex-col gap-3.5">
              <InputField
                id="si-email" label="Alamat Email" type="email"
                placeholder="kamu@email.com" value={signInData.email} onChange={(v) => onSignInChange("email", v)}
                icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className="h-4 w-4"><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>}
              />
              <InputField
                id="si-pass" label="Kata Sandi" type={siShowPass ? "text" : "password"}
                placeholder="••••••••" value={signInData.password} onChange={(v) => onSignInChange("password", v)}
                icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className="h-4 w-4"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path strokeLinecap="round" strokeLinejoin="round" d="M7 11V7a5 5 0 0110 0v4"/></svg>}
                rightEl={
                  <button type="button" onClick={() => setSiShowPass(!siShowPass)} className="text-white/30 hover:text-white/60 transition-colors cursor-pointer">
                    {siShowPass ? <EyeClosedIcon /> : <EyeOpenIcon />}
                  </button>
                }
              />
              <div className="flex justify-end">
                <button type="button" className="text-[11.5px] text-violet-400/70 hover:text-violet-300 transition-colors">
                  Lupa kata sandi?
                </button>
              </div>
              <button type="button" onClick={onSignIn} disabled={isLoading || !signInData.email || !signInData.password}
                className="group relative mt-1 w-full overflow-hidden rounded-xl py-3.5 text-[13.5px] font-semibold text-white
                  bg-gradient-to-r from-violet-500 to-violet-600
                  shadow-[0_4px_20px_rgba(139,92,246,0.35)]
                  hover:from-violet-400 hover:to-violet-500
                  hover:shadow-[0_4px_28px_rgba(139,92,246,0.5)]
                  active:scale-[.98] transition-all duration-200
                  disabled:opacity-60 disabled:cursor-not-allowed">
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/0 via-white/5 to-white/0
                  translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                {isLoading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/>
                    </svg>
                    Memproses...
                  </span>
                ) : "Masuk ke Akun"}
              </button>
            </div>
          )}

          {/* SIGN UP FORM */}
          {mode === "signup" && (
            <div className="flex flex-col gap-3">
              <InputField
                id="su-name" label="Nama Lengkap" type="text"
                placeholder="Nama kamu" value={signUpData.name} onChange={(v) => onSignUpChange("name", v)}
                icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className="h-4 w-4"><path strokeLinecap="round" strokeLinejoin="round" d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>}
              />
              <InputField
                id="su-email" label="Alamat Email" type="email"
                placeholder="kamu@email.com" value={signUpData.email} onChange={(v) => onSignUpChange("email", v)}
                icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className="h-4 w-4"><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>}
              />
              <div className="flex flex-col gap-1.5">
                <InputField
                  id="su-pass" label="Kata Sandi" type={suShowPass ? "text" : "password"}
                  placeholder="Min. 8 karakter" value={signUpData.password} onChange={(v) => onSignUpChange("password", v)}
                  icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className="h-4 w-4"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path strokeLinecap="round" strokeLinejoin="round" d="M7 11V7a5 5 0 0110 0v4"/></svg>}
                  rightEl={
                    <button type="button" onClick={() => setSuShowPass(!suShowPass)} className="text-white/30 hover:text-white/60 transition-colors cursor-pointer">
                      {suShowPass ? <EyeClosedIcon /> : <EyeOpenIcon />}
                    </button>
                  }
                />
                <PasswordStrength password={signUpData.password} />
              </div>

              <label className="flex items-start gap-2.5 cursor-pointer mt-0.5">
                <div className={`mt-[2px] h-4 w-4 shrink-0 rounded flex items-center justify-center border transition-all duration-150
                  ${agree ? "border-violet-400 bg-violet-500" : "border-white/[0.15] bg-white/[0.04]"}`}
                  onClick={() => setAgree(!agree)}>
                  {agree && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={3} className="h-2.5 w-2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/>
                    </svg>
                  )}
                </div>
                <span className="text-[11.5px] text-white/35 leading-relaxed">
                  Saya setuju dengan{" "}
                  <span className="text-violet-400/80 hover:text-violet-300 cursor-pointer transition-colors">Syarat Layanan</span>
                  {" "}dan{" "}
                  <span className="text-violet-400/80 hover:text-violet-300 cursor-pointer transition-colors">Kebijakan Privasi</span>
                </span>
              </label>

              <button type="button" onClick={onSignUp}
                disabled={isLoading || !agree || !signUpData.name || !signUpData.email || !signUpData.password}
                className="group relative mt-1 w-full overflow-hidden rounded-xl py-3.5 text-[13.5px] font-semibold text-white
                  bg-gradient-to-r from-violet-500 to-violet-600
                  shadow-[0_4px_20px_rgba(139,92,246,0.35)]
                  hover:from-violet-400 hover:to-violet-500
                  hover:shadow-[0_4px_28px_rgba(139,92,246,0.5)]
                  active:scale-[.98] transition-all duration-200
                  disabled:opacity-40 disabled:cursor-not-allowed">
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/0 via-white/5 to-white/0
                  translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                {isLoading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/>
                    </svg>
                    Membuat akun...
                  </span>
                ) : "Buat Akun Gratis"}
              </button>
            </div>
          )}

          {/* Skip */}
          <div className="mt-4">
            <button
              onClick={onSkip}
              className="group w-full inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.06]
                bg-transparent px-5 py-3 text-[12.5px] text-white/30 hover:text-white/50 hover:border-white/10 transition-all duration-200">
              Lewati, langsung cek lowongan
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Privacy note */}
        <div className="relative z-10 mt-5 flex items-center gap-2 text-[10.5px] text-white/18">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-3 w-3 shrink-0">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
          </svg>
          Datamu tidak pernah dijual atau dibagikan ke pihak ketiga
        </div>
      </div>

      {/* RIGHT PANEL — Avatar + Preference Recap */}
      <div className="bg-[#060b11] relative flex flex-col p-8 gap-8 overflow-hidden">

        <div className="pointer-events-none absolute top-0 right-0 h-[240px] w-[240px] rounded-full bg-violet-500/[0.07] blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-[200px] w-[200px] rounded-full bg-cyan-500/[0.05] blur-3xl" />

        <div className="relative z-10 flex flex-col gap-7 h-full">

          <p className="text-[10.5px] font-semibold tracking-[0.12em] uppercase text-white/20">
            {mode === "signup" ? "Profil kamu sedang terbentuk" : "Ringkasan preferensimu"}
          </p>

          {/* Avatar card */}
          <div className="flex flex-col items-center gap-6 rounded-2xl border border-white/[0.06]
            bg-white/[0.025] px-6 py-7 relative overflow-hidden">

            <div className="absolute inset-x-0 top-0 h-[2px] rounded-t-2xl
              bg-gradient-to-r from-violet-400 via-cyan-400 to-transparent" />

            <AvatarRing
              name={mode === "signup" ? signUpData.name : ""}
              pct={totalPct}
            />

            <div className="flex flex-col items-center gap-1.5 mt-2 min-w-0 w-full">
              <div className={`h-5 flex items-center justify-center transition-all duration-300
                ${(mode === "signup" && signUpData.name) ? "opacity-100" : "opacity-40"}`}>
                <span className="text-[15px] font-semibold text-slate-200 tracking-tight truncate max-w-[180px]">
                  {(mode === "signup" && signUpData.name) ? signUpData.name : "Nama kamu"}
                </span>
              </div>
              <div className={`h-4 flex items-center justify-center transition-all duration-300
                ${(mode === "signup" && signUpData.email) ? "opacity-100" : "opacity-30"}`}>
                <span className="text-[11.5px] text-white/40 truncate max-w-[180px]">
                  {(mode === "signup" && signUpData.email)
                    ? maskEmail(signUpData.email)
                    : "email@domain.com"}
                </span>
              </div>
            </div>

            <div className="w-full flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-white/25 font-medium">Kelengkapan profil</span>
                <span className={`text-[10px] font-bold transition-colors duration-300
                  ${totalPct === 100 ? "text-emerald-400" : "text-violet-400/70"}`}>
                  {getProfileStatusLabel(totalPct)}
                </span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 transition-all duration-700"
                  style={{ width: `${totalPct}%` }}
                />
              </div>
            </div>
          </div>

          {/* Preference recap */}
          <PreferenceRecap preferences={preferences} />

          {/* cekLoker badge */}
          <div className="mt-auto rounded-xl border border-emerald-500/[0.1] bg-emerald-500/[0.04] px-4 py-4">
            <div className="flex items-start gap-3">
              <div className="text-[18px] shrink-0 mt-0.5">💬</div>
              <div>
                <p className="text-[11.5px] text-white/45 leading-relaxed italic">
                  &ldquo;Untung sempat dicek dulu. Langsung ketahuan lowongan itu penipuan.&rdquo;
                </p>
                <p className="text-[10px] text-emerald-400/65 mt-1.5 font-medium">
                  — Pengguna CekLoker, Makassar
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
