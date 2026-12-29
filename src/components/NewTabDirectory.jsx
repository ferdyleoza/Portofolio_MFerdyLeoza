"use client";

import React from "react";
import { PROJECTS } from "@/data/portfolio";

const DIRECTORY_PAGES = [
  {
    id: "home",
    url: "ferdy://home",
    title: "Beranda (Poster & Speed Dial)",
    desc: "Halaman utama bergaya poster editorial dengan pencarian langsung dan pintasan cepat.",
  },
  {
    id: "karya",
    url: "ferdy://karya",
    title: "Arsip Karya (7 Proyek)",
    desc: "Kumpulan proyek pengembangan web, mobile, UI/UX, dan analisis sistem dengan filter kategori.",
  },
  {
    id: "pengalaman",
    url: "ferdy://pengalaman",
    title: "Pengalaman & Pendidikan",
    desc: "Riwayat magang, organisasi kampus di ULBI, kepanitiaan, dan pendidikan (IPK 3.60).",
  },
  {
    id: "profil",
    url: "ferdy://profil",
    title: "Profil, Kompetensi & Kontak",
    desc: "Identitas penyusun, katalog skill monospace, saluran resmi, dan formulir pesan.",
  },
];

const OMNIBOX_TIPS = [
  "flutter",
  "nextjs",
  "smki",
  "ucp",
  "cv",
  "golang",
  "laravel",
  "gemini",
];

export default function NewTabDirectory({ onOpenTab, onRunKeyword }) {
  return (
    <section
      aria-labelledby="judul-direktori-tab"
      className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-10 space-y-8"
    >
      <div className="pb-5 border-b-2 border-[#1A1917] space-y-1.5">
        <p className="font-mono text-xs font-semibold text-[#2A4E6C]">
          NEW TAB DIRECTORY · FERDY://NEWTAB
        </p>
        <h1
          id="judul-direktori-tab"
          className="font-serif text-3xl sm:text-4xl font-semibold text-[#1A1917]"
        >
          Indeks Halaman &amp;{" "}
          <em className="italic font-medium text-[#B34222]">Studi Kasus</em>
        </h1>
        <p className="font-sans text-sm text-[#57534A] max-w-2xl">
          Pilih halaman atau studi kasus di bawah ini untuk membukanya pada tab
          browser, atau ketik kata kunci langsung di Address Bar atas.
        </p>
      </div>

      {/* Main Pages */}
      <div className="space-y-3">
        <h2 className="font-mono text-xs font-semibold uppercase text-[#57534A]">
          01 / Halaman Utama
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {DIRECTORY_PAGES.map((page) => (
            <button
              key={page.id}
              type="button"
              onClick={() => onOpenTab(page.id)}
              className="archive-card archive-card-interactive p-4 text-left space-y-1.5"
            >
              <p className="font-mono text-[11px] text-[#2A4E6C] font-semibold">
                {page.url}
              </p>
              <p className="font-serif text-xl font-semibold text-[#1A1917]">
                {page.title}
              </p>
              <p className="font-sans text-xs text-[#57534A] leading-relaxed">
                {page.desc}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* All 7 Case Studies */}
      <div className="space-y-3">
        <h2 className="font-mono text-xs font-semibold uppercase text-[#57534A]">
          02 / Semua Studi Kasus Proyek ({PROJECTS.length})
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROJECTS.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onOpenTab(`project:${project.id}`)}
              className="archive-card archive-card-interactive p-4 text-left flex flex-col justify-between gap-2.5"
            >
              <div className="space-y-1">
                <p className="font-mono text-[11px] text-[#57534A]">
                  {project.catalogNumber} · {project.primaryCategory}
                </p>
                <p className="font-serif text-lg font-semibold text-[#1A1917] leading-snug">
                  {project.shortTitle}
                </p>
              </div>
              <p className="font-mono text-[11px] text-[#B34222] font-medium">
                {project.url}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Omnibox Shortcut Chips */}
      <div className="archive-card p-5 space-y-3">
        <p className="font-mono text-xs font-semibold uppercase text-[#1A1917]">
          03 / Pintasan Kata Kunci Address Bar (Omnibox)
        </p>
        <div className="flex flex-wrap gap-2">
          {OMNIBOX_TIPS.map((kw) => (
            <button
              key={kw}
              type="button"
              onClick={() => onRunKeyword(kw)}
              className="btn-tab"
            >
              {kw}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

