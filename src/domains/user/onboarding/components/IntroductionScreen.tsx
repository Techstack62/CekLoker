"use client";

type Props = {
  onNext: () => void;
};

const features = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 7V4h3"/><path d="M17 4h3v3"/><path d="M4 17v3h3"/><path d="M17 20h3v-3"/>
        <rect x="7" y="7" width="10" height="10" rx="1"/>
      </svg>
    ),
    title: "Deteksi otomatis berbasis AI",
    desc: "Analisis 12 indikator penipuan dari teks iklan lowongan yang kamu temukan",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 8h4V4"/><path d="M20 8h-4V4"/><path d="M4 16h4v4"/><path d="M20 16h-4v4"/>
        <circle cx="12" cy="12" r="4"/>
      </svg>
    ),
    title: "Disesuaikan dengan profilmu",
    desc: "Hasil lebih relevan setelah kamu mengisi preferensi pekerjaan di langkah berikutnya",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
        <line x1="1" y1="1" x2="23" y2="23"/>
      </svg>
    ),
    title: "Data tidak disimpan",
    desc: "Teks iklan yang kamu masukkan hanya diproses sesaat, tidak tersimpan di server",
  },
];

const steps = [
  {
    num: 1,
    title: "Upload Lowongan",
    desc: "Masukkan lowongan dalam bentuk gambar atau teks dari mana saja — WhatsApp, jobsite, atau medsos.",
  },
  {
    num: 2,
    title: "AI Menganalisis",
    desc: "Sistem AI mengevaluasi puluhan indikator penipuan secara real-time dengan akurasi tinggi.",
  },
  {
    num: 3,
    title: "Dapatkan Hasil",
    desc: "Laporan lengkap dengan skor keamanan dan insight yang bisa langsung kamu gunakan.",
  },
];

export default function IntroductionScreen({ onNext }: Props) {
  return (
    <div className="grid lg:grid-cols-[1.1fr_0.9fr] min-h-[520px] rounded-2xl overflow-hidden border border-white/[0.07] bg-[#080d14]">

      {/* ── LEFT ── */}
      <div className="flex flex-col justify-between p-9 border-r border-white/[0.05]">
        <div>

          {/* Step dots */}
          <div className="flex items-center gap-1.5 mb-6">
            <div className="h-[3px] w-7 rounded-full bg-emerald-400" />
            <div className="h-[3px] w-4 rounded-full bg-white/[0.08]" />
            <div className="h-[3px] w-4 rounded-full bg-white/[0.08]" />
          </div>

          {/* Eyebrow */}
          <div className="flex items-center gap-2 mb-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
            <span className="text-[11px] font-medium tracking-widest uppercase text-white/35">
              Langkah 1 dari 3 · Pengantar
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-[25px] font-semibold leading-snug text-slate-100 mb-2.5 tracking-tight">
            Cari kerja lebih aman
            <br />
            dengan bantuan{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">
              AI
            </span>
          </h1>

          {/* Sub */}
          <p className="text-[13px] text-white/40 leading-relaxed mb-7 max-w-[310px]">
            Sebelum mulai, kenali dulu cara CekLoker bekerja untuk melindungi kamu dari lowongan palsu.
          </p>

          {/* Feature list */}
          <div className="flex flex-col gap-2 mb-8">
            {features.map((f) => (
              <div
                key={f.title}
                className="flex items-start gap-2.5 px-3.5 py-3 rounded-xl border border-white/[0.06] bg-white/[0.02] hover:border-emerald-500/20 hover:bg-emerald-500/[0.04] transition-all duration-200 cursor-default"
              >
                <div className="w-7 h-7 rounded-lg bg-emerald-500/15 flex items-center justify-center flex-shrink-0 text-emerald-400">
                  {f.icon}
                </div>
                <div>
                  <p className="text-[13px] font-medium text-slate-200">{f.title}</p>
                  <p className="text-[11px] text-white/35 mt-0.5 leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <button
            onClick={onNext}
            className="group h-11 px-7 rounded-xl text-[13px] font-semibold flex items-center gap-2
              transition-all duration-200 active:scale-[.97]
              bg-gradient-to-r from-emerald-500 to-teal-500
              hover:from-emerald-400 hover:to-teal-400
              text-white shadow-[0_4px_20px_rgba(16,185,129,0.3)]
              hover:shadow-[0_4px_28px_rgba(16,185,129,0.45)]"
          >
            Lanjut ke preferensi
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14" height="14" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            >
              <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
            </svg>
          </button>
          <div className="flex items-center gap-1.5">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="rgba(16,185,129,0.6)"
              strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
            </svg>
            <span className="text-[11px] text-white/25">Butuh ~1 menit</span>
          </div>
        </div>
      </div>

      {/* ── RIGHT ── */}
      <div className="bg-[#060b11] flex flex-col gap-3 p-8">

        <p className="text-[10.5px] font-semibold tracking-[0.1em] uppercase text-white/20">
          Cara kerja
        </p>

        <div className="flex flex-col gap-2.5 bg-white/[0.025] border border-white/[0.055] rounded-xl p-4">
          {steps.map((s, i) => (
            <div key={s.num}>
              <div className="flex items-start gap-3">
                <div className="w-[22px] h-[22px] rounded-full flex items-center justify-center text-[11px] font-bold flex-shrink-0 mt-0.5 bg-emerald-500 text-white shadow-[0_0_10px_rgba(16,185,129,0.4)]">
                  {s.num}
                </div>
                <div>
                  <p className="text-[13px] font-medium text-emerald-300">
                    {s.title}
                  </p>
                  <p className="text-[11px] mt-0.5 leading-relaxed text-white/40">
                    {s.desc}
                  </p>
                </div>
              </div>
              {i < steps.length - 1 && (
                <div className="h-px bg-white/[0.04] mt-2.5 ml-0.5" />
              )}
            </div>
          ))}
        </div>

        <p className="text-[10.5px] font-semibold tracking-[0.1em] uppercase text-white/20 mt-1">
          Fakta singkat
        </p>

        <div className="grid grid-cols-2 gap-2">
          {[
            { val: "1 dari 3", lbl: "Lowongan online terindikasi penipuan" },
            { val: "< 5 dtk",  lbl: "Waktu rata-rata per analisis" },
          ].map((s) => (
            <div
              key={s.lbl}
              className="bg-white/[0.025] border border-white/[0.055] rounded-xl p-3.5"
            >
              <p className="text-[20px] font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300 leading-none">
                {s.val}
              </p>
              <p className="text-[11px] text-white/35 mt-1">{s.lbl}</p>
            </div>
          ))}
        </div>

        <div className="flex items-start gap-2.5 px-3.5 py-3 bg-emerald-500/[0.06] border border-emerald-500/[0.13] rounded-xl">
          <svg
            xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
            className="text-emerald-400 flex-shrink-0 mt-0.5"
          >
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
          <p className="text-[12px] text-white/36 leading-relaxed">
            <span className="font-semibold text-white/60">Privasi by default.</span>{" "}
            Tidak perlu akun. Tidak ada data yang dijual ke pihak ketiga.
          </p>
        </div>

      </div>
    </div>
  );
}