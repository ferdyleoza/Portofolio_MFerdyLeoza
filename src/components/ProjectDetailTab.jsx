"use client";

import React, { useState } from "react";
import {
  PROFILE,
  PROJECTS,
  SMKI_COMPARISON,
  SPBE_SYSTEMS,
} from "@/data/portfolio";
import { ArrowLeftMark, GithubMark } from "./Icons";

function SmkiBeforeAfterSlider() {
  const [splitPercent, setSplitPercent] = useState(50);

  return (
    <div className="archive-card p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#1A1917]/25">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2 py-0.5 bg-[#ECE5D6] border border-[#1A1917]/60 font-mono text-[10px] font-medium text-[#57534A]">
              [Disamarkan / NDA]
            </span>
            <p className="font-mono text-[11px] font-semibold uppercase text-[#B34222]">
              WIREFRAME SKEMATIK · DATA DUMMY GENERIK
            </p>
          </div>
          <h3 className="font-serif text-xl font-semibold text-[#1A1917]">
            Before-After Comparison Slider: Modul SMKI (Sub-Modul A &amp; B)
          </h3>
        </div>
        <span className="font-mono text-xs px-2.5 py-1 bg-[#ECE5D6] border border-[#1A1917] text-[#1A1917]">
          Posisi Geser: {splitPercent}%
        </span>
      </div>

      {/* Interactive Wireframe Split Canvas (Generic Dummy Data Only) */}
      <div className="relative border-2 border-[#1A1917] bg-[#F4EFE4] overflow-hidden min-h-[300px] sm:min-h-[310px]">
        {/* AFTER Layer (Redesigned Generic Wireframe) */}
        <div className="p-4 sm:p-5 bg-[#FAF6EE] h-full min-h-[300px] sm:min-h-[310px] flex flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1A1917]/30 pb-2.5">
            <span className="font-mono text-[11px] font-semibold px-2 py-0.5 bg-[#355E4B] text-[#FAF6EE]">
              {SMKI_COMPARISON.afterLabel}
            </span>
            <span className="font-mono text-[11px] text-[#355E4B] font-medium">
              PROTOTYPE WIREFRAME · DATA CONTOH
            </span>
          </div>

          <div className="my-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="border-[1.5px] border-[#1A1917] bg-[#ECE5D6] p-3 space-y-1.5">
              <p className="font-mono text-[10px] font-semibold text-[#355E4B]">
                BLOK 01 / NAVIGASI IA
              </p>
              <div className="space-y-1 font-mono text-[10px] text-[#1A1917]">
                <div className="px-2 py-1 bg-[#FAF6EE] border border-[#1A1917]">
                  &gt; Sub-Modul A [Aktif]
                </div>
                <div className="px-2 py-1 bg-[#F4EFE4] border border-[#1A1917]/40">
                  &gt; Sub-Modul B
                </div>
                <div className="px-2 py-1 bg-[#F4EFE4] border border-[#1A1917]/40">
                  &gt; Antrean Status
                </div>
              </div>
            </div>
            <div className="border-[1.5px] border-[#1A1917] bg-[#F4EFE4] p-3 space-y-1.5">
              <p className="font-mono text-[10px] font-semibold text-[#2A4E6C]">
                BLOK 02 / FORMULIR TERSTRUKTUR
              </p>
              <p className="font-sans text-xs text-[#1A1917]">
                Input contoh (Pemohon, Unit, Kategori) dikelompokkan per tahap
                dengan label eksplisit &amp; validasi real-time.
              </p>
            </div>
            <div className="border-[1.5px] border-[#1A1917] bg-[#FAF6EE] p-3 space-y-1.5">
              <p className="font-mono text-[10px] font-semibold text-[#B34222]">
                BLOK 03 / UMPAN BALIK STATUS
              </p>
              <p className="font-sans text-xs text-[#1A1917]">
                Kartu ringkasan contoh (#DOC-001 · Menunggu Verifikasi) konsisten
                mengikuti Design System Figma.
              </p>
            </div>
          </div>

          <p className="font-mono text-[11px] text-[#57534A] border-t border-[#1A1917]/20 pt-2">
            Visualisasi menggunakan wireframe &amp; data dummy generik; seluruh
            tampilan dan data asli instansi dirahasiakan (NDA).
          </p>
        </div>

        {/* BEFORE Layer (Clipped Legacy Generic Wireframe) */}
        <div
          style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
          className="absolute inset-0 p-4 sm:p-5 bg-[#E5DDD0] flex flex-col justify-between"
          aria-hidden="true"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1A1917]/40 pb-2.5">
            <span className="font-mono text-[11px] font-semibold px-2 py-0.5 bg-[#B34222] text-[#FFFFFF]">
              {SMKI_COMPARISON.beforeLabel}
            </span>
            <span className="font-mono text-[11px] text-[#57534A]">
              SKEMATIK AWAL · DATA CONTOH
            </span>
          </div>

          <div className="my-4 border border-dashed border-[#1A1917]/70 bg-[#DFD7C8] p-3.5 space-y-2.5">
            <p className="font-mono text-[11px] font-semibold text-[#1A1917]">
              TEMUAN AUDIT HEURISTIC (WIREFRAME GENERIK):
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-sans text-xs text-[#57534A]">
              <div className="p-2.5 border border-[#1A1917]/40 bg-[#ECE5D6]">
                Seluruh kolom formulir Sub-Modul A &amp; B menumpuk dalam satu
                halaman panjang tanpa pemisahan tahap yang jelas.
              </div>
              <div className="p-2.5 border border-[#1A1917]/40 bg-[#ECE5D6]">
                Hirarki menu internal dan indikator status belum seragam antar
                layar sehingga memperlambat alur verifikasi.
              </div>
            </div>
          </div>

          <p className="font-mono text-[11px] text-[#57534A] border-t border-[#1A1917]/25 pt-2">
            Geser pegangan ke kiri untuk melihat rancangan sesudah redesain.
          </p>
        </div>

        {/* Vertical Split Indicator Line */}
        <div
          style={{ left: `${splitPercent}%` }}
          className="absolute top-0 bottom-0 w-[3px] -ml-[1.5px] bg-[#1A1917] pointer-events-none"
          aria-hidden="true"
        >
          <span className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 px-1.5 py-1 bg-[#C44D2B] text-[#FFFFFF] border-2 border-[#1A1917] font-mono text-[10px] font-bold">
            &lt;|&gt;
          </span>
        </div>
      </div>

      {/* Accessible Range Control */}
      <div className="space-y-2">
        <div className="flex items-center justify-between font-mono text-[11px] text-[#57534A]">
          <label htmlFor="smki-comparison-slider">
            Geser Perbandingan Wireframe Before / After
          </label>
          <span>Gunakan slider atau tombol panah kiri/kanan</span>
        </div>
        <input
          id="smki-comparison-slider"
          type="range"
          min={5}
          max={95}
          value={splitPercent}
          onChange={(event) => setSplitPercent(Number(event.target.value))}
          suppressHydrationWarning
          className="comparison-range"
        />
      </div>

      {/* Written Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
        <div className="p-4 border-[1.5px] border-[#1A1917] bg-[#ECE5D6] space-y-2">
          <p className="font-mono text-[11px] font-semibold text-[#B34222]">
            KONDISI SEBELUM (BEFORE)
          </p>
          <ul className="space-y-1.5 font-sans text-xs leading-relaxed text-[#1A1917] list-disc pl-4">
            {SMKI_COMPARISON.beforePoints.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
        </div>
        <div className="p-4 border-[1.5px] border-[#1A1917] bg-[#FAF6EE] space-y-2">
          <p className="font-mono text-[11px] font-semibold text-[#355E4B]">
            HASIL REDESAIN (AFTER)
          </p>
          <ul className="space-y-1.5 font-sans text-xs leading-relaxed text-[#1A1917] list-disc pl-4">
            {SMKI_COMPARISON.afterPoints.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function SpbeUcpSwitcher() {
  const [selectedId, setSelectedId] = useState(SPBE_SYSTEMS[0].id);
  const current =
    SPBE_SYSTEMS.find((item) => item.id === selectedId) || SPBE_SYSTEMS[0];

  return (
    <div className="archive-card p-5 sm:p-6 space-y-5">
      <div className="pb-3 border-b border-[#1A1917]/25 space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-2 py-0.5 bg-[#ECE5D6] border border-[#1A1917] font-mono text-[10px] font-semibold text-[#1A1917]">
            [NDA / Disamarkan]
          </span>
          <p className="font-mono text-[11px] font-semibold uppercase text-[#355E4B]">
            SWITCHER INTERAKTIF · 3 BERKAS SAMARAN SPBE
          </p>
        </div>
        <h3 className="font-serif text-xl font-semibold text-[#1A1917]">
          Pemodelan Sparx Enterprise Architect &amp; Metode Use Case Point (UCP)
        </h3>
      </div>

      {/* Formula Schematic Box */}
      <div className="p-4 border-[1.5px] border-[#1A1917] bg-[#1A1917] text-[#FAF6EE] font-mono">
        <p className="text-[11px] text-[#E8E1D3] uppercase mb-1.5">
          Skema Rumus Evaluasi Kelayakan Estimasi Pengembangan
        </p>
        <p className="text-sm sm:text-base font-semibold tracking-wide text-[#FAF6EE] break-words">
          (UAW + UUCW) &times; TCF &times; ECF &rarr;{" "}
          <span className="text-[#E06844]">Rekomendasi Kelayakan</span>
        </p>
        <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] text-[#E8E1D3]">
          <div className="border border-[#FAF6EE]/25 px-2.5 py-1.5">
            <strong className="text-[#FAF6EE]">UAW:</strong> Unadjusted Actor Weight
          </div>
          <div className="border border-[#FAF6EE]/25 px-2.5 py-1.5">
            <strong className="text-[#FAF6EE]">UUCW:</strong> Unadjusted Use Case Weight
          </div>
          <div className="border border-[#FAF6EE]/25 px-2.5 py-1.5">
            <strong className="text-[#FAF6EE]">TCF:</strong> Technical Complexity Factor
          </div>
          <div className="border border-[#FAF6EE]/25 px-2.5 py-1.5">
            <strong className="text-[#FAF6EE]">ECF:</strong> Environmental Complexity Factor
          </div>
        </div>
      </div>

      {/* 3-System Switcher Tabs */}
      <div
        role="tablist"
        aria-label="Pilih berkas sistem SPBE samaran"
        className="flex flex-wrap gap-2"
      >
        {SPBE_SYSTEMS.map((sys) => {
          const active = sys.id === current.id;
          return (
            <button
              key={sys.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedId(sys.id)}
              suppressHydrationWarning
              className={`btn-tab ${active ? "btn-tab-active" : ""}`}
            >
              <span>{sys.code}:</span> <span className="ml-1">{sys.name}</span>
            </button>
          );
        })}
      </div>

      {/* Active System Dossier Panel */}
      <div
        role="tabpanel"
        className="p-4 sm:p-5 border-[1.5px] border-[#1A1917] bg-[#ECE5D6] space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#1A1917]/25">
          <div>
            <p className="font-mono text-[11px] font-semibold text-[#355E4B]">
              {current.code} · {current.scope}
            </p>
            <h4 className="font-serif text-2xl font-semibold text-[#1A1917]">
              {current.name}
            </h4>
          </div>
          <span className="px-2.5 py-1 bg-[#FAF6EE] border border-[#1A1917] font-mono text-[11px] text-[#1A1917]">
            Sparx Enterprise Architect
          </span>
        </div>

        <p className="font-sans text-sm text-[#1A1917] leading-relaxed">
          {current.focus}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="p-3.5 bg-[#FAF6EE] border border-[#1A1917] space-y-1">
            <p className="font-mono text-[11px] font-semibold text-[#2A4E6C]">
              01 / UAW (AKTOR)
            </p>
            <p className="font-sans text-xs leading-relaxed text-[#57534A]">
              {current.uawNote}
            </p>
          </div>
          <div className="p-3.5 bg-[#FAF6EE] border border-[#1A1917] space-y-1">
            <p className="font-mono text-[11px] font-semibold text-[#B34222]">
              02 / UUCW (USE CASE)
            </p>
            <p className="font-sans text-xs leading-relaxed text-[#57534A]">
              {current.uucwNote}
            </p>
          </div>
          <div className="p-3.5 bg-[#FAF6EE] border border-[#1A1917] space-y-1">
            <p className="font-mono text-[11px] font-semibold text-[#355E4B]">
              03 / TCF &times; ECF &rarr; KELAYAKAN
            </p>
            <p className="font-sans text-xs leading-relaxed text-[#57534A]">
              {current.tcfEcfNote}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProjectDetailTab({ projectId, onOpenTab }) {
  const project = PROJECTS.find((p) => p.id === projectId);

  if (!project) {
    return (
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12">
        <div className="archive-card p-6 space-y-4 max-w-2xl">
          <p className="font-mono text-xs text-[#B34222]">
            404 / ARSIP TIDAK DITEMUKAN
          </p>
          <p className="font-sans text-sm text-[#1A1917]">
            Proyek yang diminta tidak ditemukan pada katalog saat ini.
          </p>
          <button
            type="button"
            onClick={() => onOpenTab("karya")}
            suppressHydrationWarning
            className="btn-mechanical btn-paper"
          >
            Kembali ke Arsip Karya
          </button>
        </div>
      </div>
    );
  }

  return (
    <article className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-10 space-y-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onOpenTab("karya")}
          suppressHydrationWarning
          className="btn-mechanical btn-paper"
        >
          <ArrowLeftMark className="w-4 h-4" />
          <span>Kembali ke Arsip Karya</span>
        </button>

        <span className="font-mono text-xs text-[#57534A]">
          {project.catalogNumber} · {project.url}
        </span>
      </div>

      {/* Balanced 2-Column Editorial Dossier Header */}
      <header className="archive-card p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        <div className="lg:col-span-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#1A1917]/25">
            <span className="font-mono text-xs font-semibold text-[#2A4E6C]">
              {project.context}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {project.isNda && (
                <span className="px-2.5 py-0.5 bg-[#ECE5D6] border border-[#1A1917]/60 font-mono text-[11px] font-medium text-[#57534A]">
                  [Disamarkan / NDA]
                </span>
              )}
              {project.categories.map((cat) => (
                <span
                  key={cat}
                  className="px-2.5 py-0.5 bg-[#ECE5D6] border border-[#1A1917] font-mono text-[11px] font-semibold uppercase text-[#1A1917]"
                >
                  {cat}
                </span>
              ))}
            </div>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1A1917] leading-tight">
            {project.title}
          </h1>

          <p className="font-sans text-[15px] leading-[1.72] text-[#1A1917] max-w-3xl">
            {project.summary}
          </p>
        </div>

        <aside className="lg:col-span-4 lg:border-l lg:border-[#1A1917]/25 lg:pl-7 space-y-4">
          <div className="space-y-2 pb-3 border-b border-[#1A1917]/20">
            <p className="font-mono text-[10px] uppercase text-[#57534A]">
              Peran Penyusun
            </p>
            <p className="font-mono text-xs font-semibold text-[#1A1917]">
              {project.role}
            </p>
          </div>

          {project.isNda && (
            <div className="p-3 bg-[#ECE5D6] border border-[#1A1917] font-mono text-[11px] leading-relaxed text-[#1A1917]">
              Catatan Kerahasiaan: Nama sistem internal, kode modul, dan data
              instansi disamarkan sesuai ketentuan kerahasiaan magang (NDA).
            </div>
          )}

          <div className="flex flex-col gap-2">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-mechanical btn-paper w-full"
            >
              <GithubMark className="w-4 h-4" />
              <span>Lihat Profil GitHub</span>
            </a>
            <button
              type="button"
              onClick={() => onOpenTab("profil")}
              suppressHydrationWarning
              className="btn-mechanical btn-ink w-full"
            >
              <span>Diskusikan Proyek Ini</span>
            </button>
          </div>
        </aside>
      </header>

      {project.specialWidget === "smki-slider" && <SmkiBeforeAfterSlider />}
      {project.specialWidget === "spbe-switcher" && <SpbeUcpSwitcher />}

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-7 archive-card p-5 sm:p-6 space-y-3">
          <h2 className="font-mono text-xs font-semibold uppercase text-[#2A4E6C] pb-2 border-b border-[#1A1917]/25">
            Rincian Kontribusi &amp; Lingkup Pengerjaan
          </h2>
          <ul className="space-y-2.5 border-l-2 border-[#1A1917] pl-4">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="font-sans text-sm leading-relaxed text-[#1A1917]"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-5 archive-card p-5 sm:p-6 flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <h2 className="font-mono text-xs font-semibold uppercase text-[#355E4B] pb-2 border-b border-[#1A1917]/25">
              Perkakas &amp; Tumpukan Teknologi
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((techItem) => (
                <span
                  key={techItem}
                  className="px-2.5 py-1 bg-[#ECE5D6] border border-[#1A1917] font-mono text-xs text-[#1A1917]"
                >
                  {techItem}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-[#1A1917]/25 flex flex-col gap-2.5">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-mechanical btn-paper w-full"
            >
              <GithubMark className="w-4 h-4" />
              <span>Lihat Profil GitHub</span>
            </a>
            <button
              type="button"
              onClick={() => onOpenTab("profil")}
              suppressHydrationWarning
              className="btn-mechanical btn-ink w-full"
            >
              <span>Diskusikan Proyek Ini</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
