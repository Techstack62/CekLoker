// Logic/helper functions for onboarding domain
import type { PreferenceData } from "./types";

// Options for dropdown fields
export const FIELD_OPTIONS = [
  "Teknologi & IT",
  "Desain & Kreatif",
  "Keuangan & Akuntansi",
  "Pemasaran & Sales",
  "Operasional & Logistik",
  "SDM & HRD",
  "Kesehatan & Medis",
  "Pendidikan",
  "Hukum",
  "Lainnya",
];

export const LEVEL_OPTIONS = [
  "Entry level / Staf",
  "Junior (1–2 thn)",
  "Mid (3–5 thn)",
  "Senior (5–10 thn)",
  "Manajer / Lead",
  "Directeur ke atas",
];

export const TYPE_OPTIONS = [
  "Full-time",
  "Part-time",
  "Freelance / Proyek",
  "Kontrak",
  "Magang",
];

export const LOC_OPTIONS = [
  "WFO – di kantor",
  "WFH – remote penuh",
  "Hybrid",
  "Fleksibel",
];

export const EDU_OPTIONS = [
  "SMA / SMK",
  "D3",
  "S1 / D4",
  "S2",
  "S3",
];

export const SIZE_OPTIONS = [
  "Startup kecil (<50)",
  "Menengah (50–500)",
  "Besar (500–5.000)",
  "Korporat (>5.000)",
  "Tidak ada preferensi",
];

// Calculate completion percentage for preferences
export function calculatePreferencesCompletion(preferences: PreferenceData): number {
  const values = [
    preferences.field,
    preferences.level,
    preferences.type,
    preferences.loc,
    preferences.edu,
    preferences.city,
  ];
  const filled = values.filter(Boolean).length;
  return Math.round((filled / 6) * 100);
}

// Calculate total profile completion including form fields
export function calculateTotalCompletion(
  preferences: PreferenceData,
  formFields: { name: string; email: string; password: string }
): number {
  const prefFilled = [
    preferences.field,
    preferences.level,
    preferences.type,
    preferences.loc,
    preferences.edu,
    preferences.city,
  ].filter(Boolean).length;

  const formFilled = [formFields.name, formFields.email, formFields.password].filter(Boolean).length;

  return Math.round(((prefFilled + formFilled) / 9) * 100);
}

// Get quality label based on completion percentage
export function getQualityLabel(percentage: number): string {
  if (percentage < 30) return "Rendah";
  if (percentage < 60) return "Sedang";
  if (percentage < 90) return "Baik";
  return "Sangat baik";
}

// Get profile status label based on completion percentage
export function getProfileStatusLabel(percentage: number): string {
  if (percentage < 30) return "Baru mulai";
  if (percentage < 60) return "Sedang berjalan";
  if (percentage < 90) return "Hampir selesai";
  return "Lengkap! 🎉";
}

// Format salary range
export function formatSalaryRange(salMin: number, salMax: number): string {
  const lo = Math.min(salMin, salMax);
  const hi = Math.max(salMin, salMax);
  return `Rp ${lo} – ${hi} jt`;
}

// Validate email format
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Validate password strength
export function getPasswordStrength(password: string): {
  score: number;
  label: string;
  isStrong: boolean;
} {
  if (!password) return { score: 0, label: "", isStrong: false };

  const checks = [
    password.length >= 8,
    /[A-Z]/.test(password),
    /[0-9]/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ];

  const score = checks.filter(Boolean).length;
  const labels = ["", "Lemah", "Cukup", "Kuat", "Sangat Kuat"];
  const label = labels[score] || "";

  return {
    score,
    label,
    isStrong: score >= 3,
  };
}

// Check if password confirmation matches
export function doPasswordsMatch(password: string, confirmPassword: string): boolean {
  return !!confirmPassword && !!password && confirmPassword === password;
}

// Get initials from name (max 2 words)
export function getInitials(name: string): string {
  return name
    .trim()
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
}

// Mask email for privacy (e.g., "john@example.com" -> "jo***@example.com")
export function maskEmail(email: string): string {
  return email.replace(/(.{2}).*(@.*)/, "$1***$2");
}

// Check if user can proceed to next step
export function canProceedFromPreferences(preferences: PreferenceData): boolean {
  const values = [
    preferences.field,
    preferences.level,
    preferences.type,
    preferences.loc,
    preferences.edu,
    preferences.city,
  ];
  return values.filter(Boolean).length >= 3;
}

// Get progress message based on completion
export function getProgressMessage(filledCount: number): string {
  if (filledCount === 0) {
    return "Isi preferensi untuk mulai mendapat rekomendasi.";
  }
  if (filledCount < 3) {
    return `Tambah ${3 - filledCount} kolom lagi untuk membuka rekomendasi.`;
  }
  if (filledCount < 6) {
    return "Lengkapi semua kolom untuk rekomendasi yang lebih akurat.";
  }
  return "Profil kamu lengkap! Rekomendasi akan sangat personal.";
}

// Generate preference chips for display
export function generatePreferenceChips(preferences: PreferenceData): Array<{ icon: string; label: string }> {
  const chips = [];

  if (preferences.field) chips.push({ icon: "💼", label: preferences.field });
  if (preferences.level) chips.push({ icon: "📈", label: preferences.level });
  if (preferences.type) chips.push({ icon: "⏱️", label: preferences.type });
  if (preferences.loc) chips.push({ icon: "🏠", label: preferences.loc });
  if (preferences.city) chips.push({ icon: "📍", label: preferences.city });

  return chips;
}

// Calculate SVG circle progress
export function calculateCircleProgress(percentage: number, radius: number = 20): {
  circumference: number;
  offset: number;
} {
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;
  return { circumference, offset };
}