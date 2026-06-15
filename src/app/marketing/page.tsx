"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Zap, Lock, Users } from "lucide-react";

export default function Home() {
const [isScrolling, setIsScrolling] = useState(false);
const [activeSection, setActiveSection] = useState("home");


  useEffect(() => {
  const sections = ["home", "features", "how-it-works", "about"];

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    },
    {
      threshold: 0.3,
    }
  );

  sections.forEach((id) => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });

  return () => observer.disconnect();
}, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolling(window.scrollY > 8);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


  return (
    <div className="relative min-h-screen overflow-hidden text-white bg-[radial-gradient(circle_at_20%_20%,rgba(16,185,129,0.25),transparent_40%),radial-gradient(circle_at_80%_50%,rgba(59,130,246,0.15),transparent_40%),#020617]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(16,185,129,0.22),transparent_30%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_45%,rgba(59,130,246,0.18),transparent_35%)]" />

      <main className="relative z-10 mx-auto max-w-7xl px-6 pb-20 pt-24 sm:px-8">
        <header
  className="fixed top-6 left-1/2 z-50 w-[calc(100%-48px)] max-w-7xl flex items-center justify-between gap-4 rounded-[2rem]
border border-white/10
bg-[#020617]/80
px-6 py-4 shadow-2xl
transition-all duration-300 backdrop-blur-xl"
  style={{
     transform: `translate(-50%, ${isScrolling ? 16 : 0}px)`
  }}
>
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-emerald-400">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-lg font-semibold tracking-tight text-white">CekLoker</span>
              <span className="text-xs text-white/70">Aman dari penipuan lowongan</span>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 text-sm md:flex">

  {/* Beranda */}
  <Link
    href="#home"
    className={`relative transition-all duration-200 ${
      activeSection === "home"
        ? "text-emerald-400"
        : "text-white/80 hover:text-white hover:-translate-y-[1px]"
    }`}
  >
    Beranda
    <span
      className={`absolute -bottom-2 left-0 h-[2px] w-full rounded-full bg-emerald-400 transition-all duration-300 ${
        activeSection === "home"
          ? "opacity-100 scale-x-100"
          : "opacity-0 scale-x-0"
      }`}
    />
  </Link>

  {/* Keunggulan */}
  <Link
    href="#features"
    className={`relative transition-all duration-200 ${
      activeSection === "features"
        ? "text-emerald-400"
        : "text-white/80 hover:text-white hover:-translate-y-[1px]"
    }`}
  >
    Keunggulan
    <span
      className={`absolute -bottom-2 left-0 h-[2px] w-full rounded-full bg-emerald-400 transition-all duration-300 ${
        activeSection === "features"
          ? "opacity-100 scale-x-100"
          : "opacity-0 scale-x-0"
      }`}
    />
  </Link>

  {/* Cara Kerja */}
  <Link
    href="#how-it-works"
    className={`relative transition-all duration-200 ${
      activeSection === "how-it-works"
        ? "text-emerald-400"
        : "text-white/80 hover:text-white hover:-translate-y-[1px]"
    }`}
  >
    Cara Kerja
    <span
      className={`absolute -bottom-2 left-0 h-[2px] w-full rounded-full bg-emerald-400 transition-all duration-300 ${
        activeSection === "how-it-works"
          ? "opacity-100 scale-x-100"
          : "opacity-0 scale-x-0"
      }`}
    />
  </Link>

  {/* Tentang Kami */}
  <Link
    href="#about"
    className={`relative transition-all duration-200 ${
      activeSection === "about"
        ? "text-emerald-400"
        : "text-white/80 hover:text-white hover:-translate-y-[1px]"
    }`}
  >
    Tentang Kami
    <span
      className={`absolute -bottom-2 left-0 h-[2px] w-full rounded-full bg-emerald-400 transition-all duration-300 ${
        activeSection === "about"
          ? "opacity-100 scale-x-100"
          : "opacity-0 scale-x-0"
      }`}
    />
  </Link>

</nav>

          <div className="flex items-center gap-3">
            <Link href="/onboarding" className="inline-flex items-center gap-2 rounded-full bg-emerald-400 px-6 py-3 text-sm font-medium text-black shadow-lg shadow-emerald-400/30 transition hover:scale-105 hover:bg-emerald-300">
              Cek Lowongan Sekarang
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </header>

        <section id="home" className="relative grid gap-12 pt-12 lg:grid-cols-[1fr_1fr] lg:items-stretch">
          <div className="max-w-2xl relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/30 bg-emerald-200/10 px-4 py-2 text-sm font-medium text-emerald-100">
              <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              AI Powered Scam Detection
            </div>

            <h1 className="mt-8 text-5xl font-semibold leading-tight tracking-tight text-white sm:text-6xl">
              Cari lowongan kerja aman,
              <br />
              <span className="bg-gradient-to-r from-green-300 to-cyan-300 bg-clip-text text-transparent">hindari penipuan.</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg text-white/70 sm:text-xl">
              CekLoker menganalisis ribuan lowongan kerja menggunakan AI untuk memastikan setiap peluang kerja itu nyata dan terpercaya.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link href="/onboarding" className="inline-flex items-center gap-2 rounded-full bg-emerald-400 px-6 py-3 text-sm font-medium text-black shadow-lg shadow-emerald-400/30 transition hover:scale-105 hover:bg-emerald-300">
                Cek Lowongan Sekarang
              </Link>
              <a href="#how-it-works" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm text-white/90 transition hover:bg-white/20">
                <span>▶</span>
                Lihat cara kerjanya
              </a>
            </div>
          </div>

          <div className="relative flex h-full items-center justify-center overflow-hidden">
            <div className="relative flex h-full w-full max-w-[900px] items-center justify-center rounded-[2.75rem] bg-transparent p-4">
              <Image
                src="/icon2.png"
                alt="CekLoker - AI Scam Detection for Job Listings"
                width={900}
                height={900}
                className="h-full w-auto max-h-full max-w-full object-contain"
                style={{ mixBlendMode: 'lighten' }}
                unoptimized
              />
            </div>
          </div>
        </section>

        <section id="features" className="relative mt-16 overflow-hidden rounded-[2rem] bg-[#0a0f1a] px-12 py-14">
          {/* Ambient glows */}
          <div className="pointer-events-none absolute -left-16 -top-20 h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.18),transparent_70%)]" />
          <div className="pointer-events-none absolute -bottom-16 -right-10 h-[280px] w-[280px] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.14),transparent_70%)]" />

          {/* Header */}
          <div className="relative z-10 mb-10">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-4 py-[5px] text-xs font-medium tracking-wider text-emerald-300">
              <span className="h-[7px] w-[7px] rounded-full bg-emerald-400" />
              Kenapa CekLoker?
            </div>

            <h2 className="mb-3 text-[30px] font-semibold leading-tight tracking-tight text-slate-100">
              Teknologi yang benar-benar{" "}
              <span className="bg-gradient-to-r from-emerald-300 to-cyan-300 bg-clip-text text-transparent">
                melindungi karirmu
              </span>
            </h2>

            <p className="max-w-md text-sm leading-relaxed text-white/45">
              Bukan sekadar pengecekan biasa — AI kami memverifikasi setiap detail
              lowongan sebelum kamu mengambil keputusan.
            </p>
          </div>

          {/* Feature grid */}
          <div className="relative z-10 grid grid-cols-2 gap-4">
            {/* FEATURE 1 - Emerald */}
            <div className="group relative overflow-hidden rounded-[20px] border border-white/[0.08] bg-white/[0.04] p-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-emerald-400/10 hover:border-emerald-400/30 hover:bg-emerald-400/5">
              <div className="absolute inset-x-0 top-0 h-[2px] rounded-t-[20px] bg-gradient-to-r from-emerald-400 to-transparent" />
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-400">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="mb-2 text-[15px] font-semibold tracking-tight text-slate-100">Akurat & Cerdas</h3>
              <p className="text-[13px] leading-relaxed text-white/45">AI menganalisis puluhan indikator penipuan secara bersamaan — dari pola bahasa hingga validasi identitas perusahaan.</p>
              <span className="mt-4 inline-block rounded-full bg-emerald-400/10 px-[10px] py-[3px] text-[11px] font-medium tracking-wide text-emerald-300">Deteksi multi-indikator</span>
            </div>

            {/* FEATURE 2 - Blue */}
            <div className="group relative overflow-hidden rounded-[20px] border border-white/[0.08] bg-white/[0.04] p-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-blue-400/10 hover:border-blue-400/30 hover:bg-blue-400/5">
              <div className="absolute inset-x-0 top-0 h-[2px] rounded-t-[20px] bg-gradient-to-r from-blue-400 to-transparent" />
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-400/10 text-blue-400">
                <Zap className="h-5 w-5" />
              </div>
              <h3 className="mb-2 text-[15px] font-semibold tracking-tight text-slate-100">Cepat & Efisien</h3>
              <p className="text-[13px] leading-relaxed text-white/45">Hasil analisis lengkap dengan skor risiko dan rekomendasi tersedia dalam hitungan detik, bukan menit.</p>
              <span className="mt-4 inline-block rounded-full bg-blue-400/10 px-[10px] py-[3px] text-[11px] font-medium tracking-wide text-blue-300">Analisis real-time</span>
            </div>

            {/* FEATURE 3 - Amber */}
            <div className="group relative overflow-hidden rounded-[20px] border border-white/[0.08] bg-white/[0.04] p-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-amber-400/10 hover:border-amber-400/30 hover:bg-amber-400/5">
              <div className="absolute inset-x-0 top-0 h-[2px] rounded-t-[20px] bg-gradient-to-r from-amber-400 to-transparent" />
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400/10 text-amber-400">
                <Lock className="h-5 w-5" />
              </div>
              <h3 className="mb-2 text-[15px] font-semibold tracking-tight text-slate-100">Privasi Terjaga</h3>
              <p className="text-[13px] leading-relaxed text-white/45">Enkripsi end-to-end memastikan data yang kamu upload tidak pernah disimpan atau digunakan untuk tujuan lain.</p>
              <span className="mt-4 inline-block rounded-full bg-amber-400/10 px-[10px] py-[3px] text-[11px] font-medium tracking-wide text-amber-300">Zero data retention</span>
            </div>

            {/* FEATURE 4 - Violet */}
            <div className="group relative overflow-hidden rounded-[20px] border border-white/[0.08] bg-white/[0.04] p-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-violet-400/10 hover:border-violet-400/30 hover:bg-violet-400/5">
              <div className="absolute inset-x-0 top-0 h-[2px] rounded-t-[20px] bg-gradient-to-r from-violet-400 to-transparent" />
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-violet-400/10 text-violet-400">
                <Users className="h-5 w-5" />
              </div>
              <h3 className="mb-2 text-[15px] font-semibold tracking-tight text-slate-100">Untuk Semua</h3>
              <p className="text-[13px] leading-relaxed text-white/45">Fresh graduate, career switcher, hingga profesional berpengalaman — semua punya risiko yang sama terhadap penipuan lowongan.</p>
              <span className="mt-4 inline-block rounded-full bg-violet-400/10 px-[10px] py-[3px] text-[11px] font-medium tracking-wide text-violet-300">Semua level karir</span>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="relative mt-16 overflow-hidden rounded-[2.5rem] bg-[#0a0f1a] px-12 py-16">
          {/* Ambient glows */}
          <div className="pointer-events-none absolute -left-20 top-1/4 h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.15),transparent_70%)]" />
          <div className="pointer-events-none absolute -right-20 top-1/2 h-[280px] w-[280px] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.12),transparent_70%)]" />
          <div className="pointer-events-none absolute -bottom-32 left-1/3 h-[300px] w-[300px] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.1),transparent_70%)]" />

          {/* Header */}
          <div className="relative z-10 mb-12">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-[5px] text-xs font-medium tracking-widest text-emerald-300">
              <span className="h-[6px] w-[6px] rounded-full bg-emerald-400" />
              Mudah • Cepat • Aman
            </div>

            <h2 className="mb-3 text-[36px] font-bold leading-tight tracking-tight text-slate-50">
              Verifikasi Lowongan dalam{" "}
              <span className="bg-gradient-to-r from-emerald-300 via-cyan-300 to-blue-300 bg-clip-text text-transparent">
                3 Langkah Sederhana
              </span>
            </h2>

            <p className="max-w-2xl text-sm leading-relaxed text-white/50">
              Proses yang dirancang untuk kecepatan dan keamanan. Dari upload hingga hasil analisis lengkap, semua terorganisir dengan sempurna.
            </p>
          </div>

          {/* Steps Grid */}
<div className="relative z-10">

  {/* CONNECTING LINE */}
  <div className="hidden md:block absolute top-1/2 left-0 right-0 h-[2px] -translate-y-1/2">
    <div className="h-full bg-gradient-to-r from-transparent via-emerald-400/30 to-transparent" />
  </div>

  <div className="grid gap-6 md:grid-cols-3 items-stretch">

    {/* STEP 1 */}
    <div className="group relative">
      
      {/* Arrow */}
      <div className="hidden md:block absolute -right-5 top-1/2 -translate-y-1/2 text-white/20 text-xl">
        →
      </div>

      <div className="relative flex flex-col h-full rounded-[24px] border border-white/[0.08] bg-white/[0.03] p-7 backdrop-blur-xl transition-all duration-300 group-hover:scale-[1.02] group-hover:shadow-lg group-hover:shadow-emerald-400/10 group-hover:border-emerald-400/30 group-hover:bg-emerald-400/5">

        {/* Header */}
        <div>
          <div className="mb-6 flex items-center justify-between">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-400/10 text-2xl transition group-hover:rotate-6">
              📤
            </div>
            <span className="text-emerald-300 text-sm font-bold">1</span>
          </div>

          <h3 className="mb-2 text-[17px] font-bold text-white">
            Upload Lowongan
          </h3>

          <p className="mb-5 text-[13px] text-white/50">
            Masukkan lowongan dalam bentuk gambar atau teks dengan fleksibel.
          </p>
        </div>

        {/* Footer */}
        <span className="mt-auto text-xs text-emerald-300">
          Mulai dari sini
        </span>
      </div>
    </div>

    {/* STEP 2 (HERO FOCUS) */}
    <div className="group relative scale-105 z-10">

      {/* Arrow */}
      <div className="hidden md:block absolute -right-5 top-1/2 -translate-y-1/2 text-white/20 text-xl">
        →
      </div>

      <div className="absolute -inset-[1px] rounded-[24px] bg-gradient-to-b from-blue-400/30 to-transparent opacity-100" />

      <div className="relative flex flex-col h-full rounded-[24px] border border-blue-400/30 bg-gradient-to-br from-blue-500/10 to-blue-400/5 p-7 backdrop-blur-xl shadow-xl shadow-blue-400/10 transition-all duration-300 group-hover:scale-[1.02] group-hover:shadow-2xl group-hover:shadow-blue-400/20">

        {/* Header */}
        <div>
          <div className="mb-6 flex items-center justify-between">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-400/20 text-2xl transition group-hover:rotate-6">
              🧠
            </div>
            <span className="text-blue-300 text-sm font-bold">2</span>
          </div>

          <h3 className="mb-2 text-[18px] font-bold text-white">
            AI Menganalisis
          </h3>

          <p className="mb-5 text-[13px] text-white/60">
            Sistem AI mengevaluasi risiko secara real-time dengan akurasi tinggi.
          </p>
        </div>

        {/* Footer */}
        <span className="mt-auto text-xs text-blue-300">
          Teknologi inti
        </span>
      </div>
    </div>

    {/* STEP 3 */}
    <div className="group relative">

      <div className="relative flex flex-col h-full rounded-[24px] border border-white/[0.08] bg-white/[0.03] p-7 backdrop-blur-xl transition-all duration-300 group-hover:scale-[1.02] group-hover:shadow-lg group-hover:shadow-violet-400/10 group-hover:border-violet-400/30 group-hover:bg-violet-400/5">

        {/* Header */}
        <div>
          <div className="mb-6 flex items-center justify-between">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-400/10 text-2xl transition group-hover:rotate-6">
              🛡️
            </div>
            <span className="text-violet-300 text-sm font-bold">3</span>
          </div>

          <h3 className="mb-2 text-[17px] font-bold text-white">
            Dapatkan Hasil
          </h3>

          <p className="mb-5 text-[13px] text-white/50">
            Laporan lengkap dengan skor keamanan dan insight yang bisa langsung digunakan.
          </p>
        </div>

        {/* Footer */}
        <span className="mt-auto text-xs text-violet-300">
          Insight akhir
        </span>
      </div>
    </div>
  </div>
</div>

</section>

   <section
  id="about"
  className="relative mt-20 overflow-hidden rounded-[2.5rem]
  bg-[radial-gradient(circle_at_20%_20%,rgba(16,185,129,0.12),transparent_40%),radial-gradient(circle_at_80%_60%,rgba(59,130,246,0.12),transparent_40%),#020617]
  px-12 py-20"
>
  {/* Ambient glows */}
  <div className="pointer-events-none absolute -left-20 top-1/3 h-[300px] w-[300px] rounded-full bg-emerald-400/10 blur-3xl" />
  <div className="pointer-events-none absolute -right-20 bottom-0 h-[300px] w-[300px] rounded-full bg-blue-400/10 blur-3xl" />
  <div className="pointer-events-none absolute left-1/2 top-0 h-[200px] w-[400px] -translate-x-1/2 rounded-full bg-cyan-400/5 blur-3xl" />

  {/* HERO TEXT */}
  <div className="relative z-10 mb-16 text-center">
    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-4 py-[5px] text-xs font-medium tracking-widest text-emerald-300">
      <span className="h-[7px] w-[7px] rounded-full bg-emerald-400" />
      Tentang CekLoker
    </div>

    <h2 className="mx-auto max-w-3xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-[52px]">
      Dibuat untuk{" "}
      <span className="bg-gradient-to-r from-emerald-300 to-cyan-300 bg-clip-text text-transparent">
        melindungi,
      </span>
      <br />
      bukan sekadar mendeteksi.
    </h2>

    <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/50 sm:text-lg">
      CekLoker lahir dari satu keyakinan sederhana —{" "}
      <span className="font-semibold text-white">
        setiap orang berhak mendapat pekerjaan yang nyata.
      </span>{" "}
      Bukan janji palsu. Bukan jebakan. Hanya peluang yang benar-benar ada.
    </p>
  </div>

  {/* 3 CARDS */}
  <div className="relative z-10 mb-16 grid gap-5 md:grid-cols-3">

    {/* Card 1 – Emerald */}
    <div className="group relative overflow-hidden rounded-[20px] border border-white/[0.08] bg-white/[0.04] p-7 transition-all duration-300 hover:border-emerald-400/30 hover:bg-emerald-400/5">
      <div className="absolute inset-x-0 top-0 h-[2px] rounded-t-[20px] bg-gradient-to-r from-emerald-400 to-transparent" />
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-400/10 text-2xl">
        🎯
      </div>
      <h3 className="mb-2 text-[15px] font-semibold tracking-tight text-slate-100">Misi kami</h3>
      <p className="text-[13px] leading-relaxed text-white/45">
        Memutus rantai penipuan lowongan kerja di Indonesia dengan teknologi AI yang mudah diakses siapa saja.
      </p>
      <span className="mt-5 inline-block rounded-full bg-emerald-400/10 px-[10px] py-[3px] text-[11px] font-medium tracking-wide text-emerald-300">
        Perlindungan nyata
      </span>
    </div>

    {/* Card 2 – Blue */}
    <div className="group relative overflow-hidden rounded-[20px] border border-white/[0.08] bg-white/[0.04] p-7 transition-all duration-300 hover:border-blue-400/30 hover:bg-blue-400/5">
      <div className="absolute inset-x-0 top-0 h-[2px] rounded-t-[20px] bg-gradient-to-r from-blue-400 to-transparent" />
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-400/10 text-2xl">
        ⚡
      </div>
      <h3 className="mb-2 text-[15px] font-semibold tracking-tight text-slate-100">Cara kami bekerja</h3>
      <p className="text-[13px] leading-relaxed text-white/45">
        AI kami dilatih dari ribuan kasus nyata — bukan teori. Setiap analisis tajam, cepat, dan berbasis data aktual.
      </p>
      <span className="mt-5 inline-block rounded-full bg-blue-400/10 px-[10px] py-[3px] text-[11px] font-medium tracking-wide text-blue-300">
        Berbasis data nyata
      </span>
    </div>

    {/* Card 3 – Amber */}
    <div className="group relative overflow-hidden rounded-[20px] border border-white/[0.08] bg-white/[0.04] p-7 transition-all duration-300 hover:border-amber-400/30 hover:bg-amber-400/5">
      <div className="absolute inset-x-0 top-0 h-[2px] rounded-t-[20px] bg-gradient-to-r from-amber-400 to-transparent" />
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-400/10 text-2xl">
        🤝
      </div>
      <h3 className="mb-2 text-[15px] font-semibold tracking-tight text-slate-100">Untuk siapa</h3>
      <p className="text-[13px] leading-relaxed text-white/45">
        Untuk kamu yang butuh kerja sungguhan. Dari fresh graduate hingga profesional — semua berhak aman mencari karir.
      </p>
      <span className="mt-5 inline-block rounded-full bg-amber-400/10 px-[10px] py-[3px] text-[11px] font-medium tracking-wide text-amber-300">
        Semua level karir
      </span>
    </div>
  </div>

  {/* QUOTE */}
<div className="relative z-10 mb-16">
  <div className="relative overflow-hidden rounded-[24px] border border-white/[0.08] bg-white/[0.04] px-12 py-12 text-center">
    
    {/* top line */}
    <div className="absolute inset-x-0 top-0 h-[2px] rounded-t-[24px] bg-gradient-to-r from-emerald-400 via-cyan-400 to-transparent" />

    {/* glow */}
    <div className="pointer-events-none absolute -right-10 -top-10 h-[180px] w-[180px] rounded-full bg-emerald-400/8 blur-2xl" />

    {/* text */}
    <p className="relative mx-auto max-w-3xl text-lg font-medium italic leading-relaxed text-white/75 sm:text-xl">
      
      {/* opening quote */}
      <span className="absolute -left-6 -top-4 text-4xl text-emerald-400/40 font-serif">
        &ldquo;
      </span>

      Satu lowongan palsu bisa merenggut{" "}
      <span className="bg-gradient-to-r from-emerald-300 to-cyan-300 bg-clip-text text-transparent not-italic font-semibold">
        tabungan, waktu, dan kepercayaan diri
      </span>{" "}
      seseorang seumur hidup. Kami membangun CekLoker agar itu tidak pernah terjadi lagi.

      {/* closing quote */}
      <span className="absolute -right-6 -bottom-4 text-4xl text-emerald-400/40 font-serif">
        &rdquo;
      </span>

    </p>
  </div>
</div>

  {/* STATS ROW */}
  <div className="relative z-10 mb-16 grid grid-cols-2 gap-4 md:grid-cols-4">
    {[
      { value: "10.000+", label: "Lowongan dianalisis", color: "emerald" },
      { value: "98%", label: "Akurasi deteksi", color: "blue" },
      { value: "< 5 detik", label: "Waktu analisis", color: "cyan" },
      { value: "0 data", label: "Disimpan setelah analisis", color: "amber" },
    ].map(({ value, label, color }) => (
      <div
        key={label}
        className={`group relative overflow-hidden rounded-[18px] border border-white/[0.08] bg-white/[0.04] p-5 text-center transition-all duration-300
          ${color === "emerald" ? "hover:border-emerald-400/30 hover:bg-emerald-400/5" : ""}
          ${color === "blue" ? "hover:border-blue-400/30 hover:bg-blue-400/5" : ""}
          ${color === "cyan" ? "hover:border-cyan-400/30 hover:bg-cyan-400/5" : ""}
          ${color === "amber" ? "hover:border-amber-400/30 hover:bg-amber-400/5" : ""}
        `}
      >
        <p className={`text-2xl font-bold
          ${color === "emerald" ? "text-emerald-300" : ""}
          ${color === "blue" ? "text-blue-300" : ""}
          ${color === "cyan" ? "text-cyan-300" : ""}
          ${color === "amber" ? "text-amber-300" : ""}
        `}>
          {value}
        </p>
        <p className="mt-1 text-[12px] text-white/40">{label}</p>
      </div>
    ))}
  </div>

  {/* TEAM / VALUES */}
  <div className="relative z-10 mb-16 grid gap-5 md:grid-cols-2">

    {/* Left – Story */}
    <div className="relative overflow-hidden rounded-[24px] border border-white/[0.08] bg-white/[0.04] p-8">
      <div className="absolute inset-x-0 top-0 h-[2px] rounded-t-[24px] bg-gradient-to-r from-violet-400 to-transparent" />
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-400/10 text-2xl">
        💡
      </div>
      <h3 className="mb-3 text-[17px] font-semibold tracking-tight text-slate-100">Kenapa kami membangun ini</h3>
      <p className="text-[13px] leading-relaxed text-white/45">
        Tim kami menyaksikan langsung bagaimana penipuan lowongan merusak kepercayaan diri pencari kerja. Dari orang-orang terdekat yang kehilangan tabungan, hingga korban yang malu melapor — kami tahu ini bukan masalah kecil.
      </p>
      <p className="mt-3 text-[13px] leading-relaxed text-white/45">
        CekLoker bukan sekadar produk. Ini adalah komitmen kami agar tidak ada lagi orang yang harus berjuang sendirian menghadapi penipuan karir.
      </p>
    </div>

    {/* Right – Values */}
    <div className="relative overflow-hidden rounded-[24px] border border-white/[0.08] bg-white/[0.04] p-8">
      <div className="absolute inset-x-0 top-0 h-[2px] rounded-t-[24px] bg-gradient-to-r from-emerald-400 via-cyan-400 to-transparent" />
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-400/10 text-2xl">
        🛡️
      </div>
      <h3 className="mb-4 text-[17px] font-semibold tracking-tight text-slate-100">Nilai-nilai kami</h3>
      <div className="space-y-3">
        {[
          { icon: "✦", label: "Transparansi", desc: "Hasil analisis dijelaskan, bukan sekadar label.", color: "emerald" },
          { icon: "✦", label: "Aksesibilitas", desc: "Gratis, tanpa daftar, untuk semua orang.", color: "blue" },
          { icon: "✦", label: "Privasi", desc: "Data kamu tidak pernah kami simpan atau jual.", color: "amber" },
          { icon: "✦", label: "Akurasi", desc: "Dilatih dari kasus nyata, bukan asumsi.", color: "cyan" },
        ].map(({ icon, label, desc, color }) => (
          <div key={label} className="flex items-start gap-3">
            <span className={`mt-[2px] text-xs
              ${color === "emerald" ? "text-emerald-400" : ""}
              ${color === "blue" ? "text-blue-400" : ""}
              ${color === "amber" ? "text-amber-400" : ""}
              ${color === "cyan" ? "text-cyan-400" : ""}
            `}>
              {icon}
            </span>
            <div>
              <span className="text-[13px] font-semibold text-white/80">{label} — </span>
              <span className="text-[13px] text-white/40">{desc}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>

  {/* CTA */}
  <div className="relative z-10 text-center">
    <p className="mb-6 text-sm text-white/40">Mulai sekarang. Akses penuh fitur. Analisis instan.</p>

    <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
      <Link
        href="/onboarding"
        className="inline-flex items-center gap-2 rounded-full bg-emerald-400 px-7 py-3 text-sm font-semibold text-black shadow-lg shadow-emerald-400/30 transition hover:scale-105 hover:bg-emerald-300"
      >
        Cek Lowonganmu Sekarang
        <span aria-hidden="true">→</span>
      </Link>
      <a
  href="#how-it-works"
  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-7 py-3 text-sm text-white/80 backdrop-blur-sm transition hover:bg-white/10"
>
  Lihat Cara Kerjanya
</a>
    </div>

    <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-sm text-white/60">
  <div className="flex items-center gap-2">
    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
    Analisis akurat
  </div>

  <div className="flex items-center gap-2">
    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
    Data aman
  </div>

  <div className="flex items-center gap-2">
    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
    Insight real-time
  </div>

  <div className="flex items-center gap-2">
    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
    Akses penuh fitur
  </div>

  <div className="flex items-center gap-2">
    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
    Dirancang untuk keamanan karir
  </div>
</div>
  </div>
</section>
      </main>
    </div>
  );
}
