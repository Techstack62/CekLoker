"use client";

import { useRef, useEffect, useState } from "react";
import type { PreferenceData } from "../types";
import {
  FIELD_OPTIONS,
  LEVEL_OPTIONS,
  TYPE_OPTIONS,
  LOC_OPTIONS,
  EDU_OPTIONS,
  SIZE_OPTIONS,
  calculatePreferencesCompletion,
  getQualityLabel,
  getProgressMessage,
} from "../onboarding.logic";

type Props = {
  preferences: PreferenceData;
  onChange: (prefs: Partial<PreferenceData>) => void;
  onNext: () => void;
  onBack: () => void;
};

function Dropdown({
  value,
  onChange,
  options,
  placeholder,
  icon,
}: {
  value: string;
  onChange: (v: string) => void;
  options: string[];
  placeholder: string;
  icon: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const filled = !!value;

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`w-full h-11 rounded-xl border text-[13px] pl-10 pr-9 text-left outline-none
          transition-all duration-200 cursor-pointer flex items-center
          ${filled
            ? "bg-white/[0.04] border-emerald-500/30 text-slate-100 shadow-[0_0_0_3px_rgba(16,185,129,0.06)]"
            : "bg-white/[0.03] border-white/[0.07] text-white/30 hover:border-white/[0.13]"
          }
          ${open ? "border-emerald-500/40 shadow-[0_0_0_3px_rgba(16,185,129,0.08)]" : ""}
        `}
      >
        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none">
          {icon}
        </span>
        <span className="truncate">{value || placeholder}</span>
        <span className={`absolute right-3 top-1/2 -translate-y-1/2 text-white/25 transition-transform duration-200 ${open ? "rotate-180" : ""}`}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="m6 9 6 6 6-6"/>
          </svg>
        </span>
      </button>

      {open && (
        <div className="absolute z-50 top-[calc(100%+6px)] left-0 right-0
          bg-[#0e1520] border border-white/[0.1] rounded-xl
          shadow-[0_16px_40px_rgba(0,0,0,0.7)] overflow-hidden">
          <div className="max-h-52 overflow-y-auto
            [&::-webkit-scrollbar]:w-1
            [&::-webkit-scrollbar-track]:bg-transparent
            [&::-webkit-scrollbar-thumb]:bg-white/10
            [&::-webkit-scrollbar-thumb]:rounded-full">
            {options.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => { onChange(opt); setOpen(false); }}
                className={`w-full text-left px-4 py-2.5 text-[13px] transition-all duration-150
                  flex items-center gap-2.5
                  ${value === opt
                    ? "bg-emerald-500/[0.15] text-emerald-300"
                    : "text-white/60 hover:bg-white/[0.06] hover:text-white/90"
                  }`}
              >
                {value === opt && (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0 text-emerald-400">
                    <path d="M20 6 9 17l-5-5"/>
                  </svg>
                )}
                <span className={value === opt ? "ml-0" : "ml-[20px]"}>{opt}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

const icons = {
  briefcase: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2"/>
      <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>
    </svg>
  ),
  user: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="4"/>
      <path d="M6 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/>
    </svg>
  ),
  clock: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <polyline points="12 6 12 12 16 14"/>
    </svg>
  ),
  home: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
    </svg>
  ),
  cap: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
      <path d="M6 12v5c3 3 9 3 12 0v-5"/>
    </svg>
  ),
  users: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
      <circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  ),
  pin: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  ),
};

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-[10.5px] font-semibold tracking-[0.08em] uppercase text-white/30">
        {label}
      </label>
      {children}
    </div>
  );
}

function SummaryRow({ icon, label, val, accent = false }: {
  icon: React.ReactNode; label: string; val: string; accent?: boolean;
}) {
  const filled = !!val && val !== "—";
  return (
    <div className={`flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-300
      ${filled ? "bg-white/[0.035]" : "bg-transparent"}`}>
      <div className={`flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-300
        ${filled ? "bg-emerald-500/15 text-emerald-400" : "bg-white/[0.04] text-white/20"}`}>
        {icon}
      </div>
      <span className="text-[11.5px] text-white/35 flex-1 leading-none">{label}</span>
      <span className={`text-[12px] font-medium text-right max-w-[140px] truncate transition-all duration-300
        ${filled ? (accent ? "text-emerald-400" : "text-slate-200") : "text-white/15 italic font-normal"}`}>
        {val || "—"}
      </span>
    </div>
  );
}

export default function PreferenceForm({ preferences, onChange, onNext, onBack }: Props) {
  const { field, level, type, loc, edu, size, city, salMin, salMax } = preferences;

  const values = [field, level, type, loc, edu, city];
  const filled = values.filter(Boolean).length;
  const pct = calculatePreferencesCompletion(preferences);
  const canNext = filled >= 3;
  const lo = Math.min(salMin, salMax);
  const hi = Math.max(salMin, salMax);

  const R = 20;
  const C = 2 * Math.PI * R;
  const arc = C - (pct / 100) * C;

  return (
    <div className="w-full rounded-2xl overflow-hidden border border-white/[0.07] bg-[#080d14]
      shadow-[0_32px_80px_rgba(0,0,0,0.55)]"
      style={{ minHeight: 620 }}>

      {/* TOP HERO STRIP */}
      <div className="relative px-10 pt-10 pb-8 border-b border-white/[0.05]
        bg-gradient-to-r from-[#0a1220] via-[#0c1628] to-[#0a1220] overflow-hidden">
        <div className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.5) 1px,transparent 1px)",
            backgroundSize: "40px 40px",
          }}/>
        <div className="pointer-events-none absolute -top-16 left-1/3 w-80 h-40 bg-emerald-500/[0.07] rounded-full blur-3xl"/>

        <div className="relative flex items-start justify-between gap-6">
          <div className="flex-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="flex items-center gap-1.5 bg-emerald-500/[0.12] border border-emerald-500/[0.2] rounded-full px-3 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"/>
                <span className="text-[10.5px] font-semibold tracking-widest uppercase text-emerald-400/80">
                  Langkah 2 dari 3
                </span>
              </div>
              <span className="text-[10.5px] text-white/20 tracking-wide">Preferensi kerja</span>
            </div>
            <h1 className="text-[28px] font-semibold leading-[1.25] text-white mb-3 tracking-tight">
              Ceritakan sedikit<br />
              tentang{" "}
              <span className="relative">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">
                  preferensi kerjamu
                </span>
                <span className="absolute -bottom-0.5 left-0 right-0 h-px bg-gradient-to-r from-emerald-500/60 to-transparent"/>
              </span>
            </h1>
            <p className="text-[13.5px] text-white/40 leading-relaxed max-w-[500px]">
              Jawaban ini membantu kami merekomendasikan pekerjaan yang paling sesuai
              dengan minat, pengalaman, dan targetmu.
            </p>
          </div>

          <div className="flex-shrink-0 flex flex-col items-center gap-2 pt-1">
            <div className="relative w-16 h-16">
              <svg viewBox="0 0 48 48" className="w-full h-full -rotate-90">
                <circle cx="24" cy="24" r={R} stroke="rgba(255,255,255,0.06)" strokeWidth="3.5" fill="none"/>
                <circle cx="24" cy="24" r={R}
                  stroke="url(#emeraldGrad)"
                  strokeWidth="3.5"
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={C}
                  strokeDashoffset={arc}
                  style={{ transition: "stroke-dashoffset 0.6s cubic-bezier(.4,0,.2,1)" }}
                />
                <defs>
                  <linearGradient id="emeraldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#10b981"/>
                    <stop offset="100%" stopColor="#2dd4bf"/>
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-[14px] font-bold text-white">
                  {pct}<span className="text-[9px] text-white/40">%</span>
                </span>
              </div>
            </div>
            <span className="text-[10px] text-white/25 tracking-wide">Kelengkapan</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 mt-6">
          {[0, 1, 2].map((i) => (
            <div key={i} className={`h-[3px] rounded-full transition-all duration-500 ${
              i === 0 ? "w-6 bg-emerald-500/40"
              : i === 1 ? "w-8 bg-emerald-400"
              : "w-4 bg-white/[0.08]"
            }`}/>
          ))}
        </div>
      </div>

      {/* BODY */}
      <div className="grid lg:grid-cols-[1fr_340px]">

        {/* LEFT: FORM */}
        <div className="flex flex-col justify-between p-10 border-r border-white/[0.05]">
          <div>
            <p className="text-[10.5px] font-semibold tracking-[0.1em] uppercase text-white/20 mb-6">
              Isi informasi di bawah · minimal 3 kolom
            </p>

            <div className="grid grid-cols-2 gap-x-5 gap-y-5">
              <Field label="Bidang pekerjaan">
                <Dropdown value={field} onChange={(v) => onChange({ field: v })} options={FIELD_OPTIONS}
                  placeholder="Pilih bidang..." icon={icons.briefcase}/>
              </Field>

              <Field label="Jenjang jabatan">
                <Dropdown value={level} onChange={(v) => onChange({ level: v })} options={LEVEL_OPTIONS}
                  placeholder="Pilih jenjang..." icon={icons.user}/>
              </Field>

              <Field label="Jenis pekerjaan">
                <Dropdown value={type} onChange={(v) => onChange({ type: v })} options={TYPE_OPTIONS}
                  placeholder="Pilih jenis..." icon={icons.clock}/>
              </Field>

              <Field label="Sistem kerja">
                <Dropdown value={loc} onChange={(v) => onChange({ loc: v })} options={LOC_OPTIONS}
                  placeholder="Pilih sistem..." icon={icons.home}/>
              </Field>

              <Field label="Pendidikan terakhir">
                <Dropdown value={edu} onChange={(v) => onChange({ edu: v })} options={EDU_OPTIONS}
                  placeholder="Pilih pendidikan..." icon={icons.cap}/>
              </Field>

              <Field label="Ukuran perusahaan">
                <Dropdown value={size} onChange={(v) => onChange({ size: v })} options={SIZE_OPTIONS}
                  placeholder="Pilih ukuran..." icon={icons.users}/>
              </Field>

              <div className="col-span-2">
                <Field label="Kota / daerah yang dituju">
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none">
                      {icons.pin}
                    </span>
                    <input type="text"
                      placeholder="mis. Jakarta, Makassar, Surabaya..."
                      value={city}
                      onChange={(e) => onChange({ city: e.target.value })}
                      className={`w-full h-11 rounded-xl border text-[13px] pl-10 pr-4 outline-none
                        transition-all duration-200
                        ${city
                          ? "bg-white/[0.04] border-emerald-500/30 text-slate-100 shadow-[0_0_0_3px_rgba(16,185,129,0.06)]"
                          : "bg-white/[0.03] border-white/[0.07] text-slate-200 placeholder:text-white/20 hover:border-white/[0.13] focus:border-emerald-500/35 focus:shadow-[0_0_0_3px_rgba(16,185,129,0.06)]"
                        }`}
                    />
                  </div>
                </Field>
              </div>

              <div className="col-span-2">
                <Field label="Kisaran gaji yang diharapkan (juta / bulan)">
                  <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4 flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-emerald-500/60"/>
                        <span className="text-[11px] text-white/30">Min</span>
                        <span className="text-[14px] font-semibold text-emerald-400 ml-1">Rp {lo} jt</span>
                      </div>
                      <div className="h-px flex-1 mx-4 bg-white/[0.06]"/>
                      <div className="flex items-center gap-2">
                        <span className="text-[14px] font-semibold text-emerald-400 mr-1">Rp {hi} jt</span>
                        <span className="text-[11px] text-white/30">Maks</span>
                        <div className="w-2 h-2 rounded-full bg-teal-400/60"/>
                      </div>
                    </div>
                    <div className="flex flex-col gap-3">
                      {([
                        { lbl: "Min", val: salMin, key: "salMin" as const },
                        { lbl: "Maks", val: salMax, key: "salMax" as const },
                      ] as const).map(({ lbl, val, key }) => (
                        <div key={lbl} className="flex items-center gap-3">
                          <span className="text-[10px] font-medium text-white/20 w-8 flex-shrink-0">{lbl}</span>
                          <input
                            type="range"
                            min={1}
                            max={100}
                            step={1}
                            value={val}
                            onChange={(e) => onChange({ [key]: Number(e.target.value) })}
                            className="flex-1 cursor-pointer rounded-full"
                            style={{ accentColor: "#10b981" }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </Field>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 mt-8 pt-6 border-t border-white/[0.04]">
            <button
              onClick={onBack}
              className="h-11 px-5 bg-transparent text-white/35 border border-white/[0.08] rounded-xl
                text-[12.5px] cursor-pointer hover:border-white/[0.18] hover:text-white/60
                transition-all duration-200 flex items-center gap-1.5">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m15 18-6-6 6-6"/>
              </svg>
              Kembali
            </button>

            <button
              onClick={onNext}
              disabled={!canNext}
              className="h-11 px-7 rounded-xl text-[13px] font-semibold flex items-center gap-2
                transition-all duration-200 active:scale-[.97]
                disabled:opacity-25 disabled:cursor-not-allowed
                bg-gradient-to-r from-emerald-500 to-teal-500
                hover:from-emerald-400 hover:to-teal-400
                text-white shadow-[0_4px_20px_rgba(16,185,129,0.3)]
                hover:shadow-[0_4px_28px_rgba(16,185,129,0.45)]">
              Buat akun
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14"/>
                <path d="m12 5 7 7-7 7"/>
              </svg>
            </button>

            <div className="flex items-center gap-1.5 ml-1">
              {canNext ? (
                <>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5"/>
                  </svg>
                  <span className="text-[11px] text-emerald-500/70">
                    {pct === 100 ? "Profil lengkap!" : "Siap dilanjutkan"}
                  </span>
                </>
              ) : (
                <span className="text-[11px] text-white/20">Isi minimal 3 kolom</span>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT: LIVE PREVIEW */}
        <div className="bg-[#060b11] flex flex-col gap-6 p-8">
          <div className="flex items-center justify-between">
            <p className="text-[10.5px] font-semibold tracking-[0.1em] uppercase text-white/20">
              Profil karir
            </p>
            {filled > 0 && (
              <span className="text-[10px] bg-emerald-500/10 text-emerald-400/80 border border-emerald-500/20
                rounded-full px-2.5 py-0.5 font-medium">
                {filled} / 6 terisi
              </span>
            )}
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white/[0.025] border border-white/[0.05]">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500/20 to-teal-500/10
              border border-emerald-500/20 flex items-center justify-center flex-shrink-0">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="8" r="4"/>
                <path d="M6 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/>
              </svg>
            </div>
            <div className="flex flex-col gap-0.5 min-w-0">
              <span className="text-[12px] font-medium text-slate-300 truncate">
                {field || "Bidang belum dipilih"}
              </span>
              <span className="text-[11px] text-white/30 truncate">
                {level || "Jenjang belum dipilih"}
              </span>
            </div>
            <div className={`ml-auto flex-shrink-0 w-2 h-2 rounded-full transition-all duration-500
              ${filled >= 2 ? "bg-emerald-400" : "bg-white/10"}`}/>
          </div>

          <div className="flex flex-col gap-1">
            {[
              { icon: icons.clock, label: "Jenis kerja", val: type },
              { icon: icons.home, label: "Sistem", val: loc },
              { icon: icons.pin, label: "Kota", val: city },
              { icon: icons.cap, label: "Pendidikan", val: edu },
              { icon: icons.users, label: "Perusahaan", val: size },
              {
                icon: (
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="12" y1="1" x2="12" y2="23"/>
                    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
                  </svg>
                ),
                label: "Gaji",
                val: `Rp ${lo} – ${hi} jt`,
                accent: true,
              },
            ].map((r) => (
              <SummaryRow key={r.label} icon={r.icon} label={r.label} val={r.val} accent={r.accent}/>
            ))}
          </div>

          <div className="mt-auto rounded-xl border border-white/[0.05] bg-white/[0.02] p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium text-white/30">Kualitas rekomendasi</span>
              <span className="text-[11px] font-bold text-emerald-400">
                {getQualityLabel(pct)}
              </span>
            </div>
            <div className="grid grid-cols-6 gap-1">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className={`h-1.5 rounded-full transition-all duration-500
                  ${i < filled ? "bg-gradient-to-r from-emerald-500 to-teal-400" : "bg-white/[0.06]"}`}/>
              ))}
            </div>
            <p className="text-[11px] text-white/25 leading-relaxed">
              {getProgressMessage(filled)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}