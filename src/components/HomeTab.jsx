"use client";

import React, { useMemo, useState } from "react";
import {
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  QUICK_SEARCH_CHIPS,
  SKILL_CATALOG,
  SPEED_DIAL_TILES,
} from "@/data/portfolio";
import {
  DownloadMark,
  GithubMark,
  LinkedinMark,
  MailMark,
  SearchMark,
} from "./Icons";

const ACCENT_TAG = {
  rust: "bg-[#C44D2B] text-[#FFFFFF]",
  cobalt: "bg-[#2A4E6C] text-[#FAF6EE]",
  pine: "bg-[#355E4B] text-[#FAF6EE]",
  ochre: "bg-[#B38534] text-[#1A1917]",
};

export default function HomeTab({ onOpenTab, onCopyEmail }) {
  const [searchQuery, setSearchQuery] = useState("");

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];

    const results = [];

    for (const project of PROJECTS) {
      const hay = [
        project.title,
        project.shortTitle,
        project.role,
        project.summary,
        project.context,
        ...project.tech,
        ...project.keywords,
      ]
        .join(" ")
        .toLowerCase();
      if (hay.includes(q)) {
        results.push({
          key: `proj-${project.id}`,
          kind: "PROYEK",
          title: project.shortTitle,
          meta: `${project.primaryCategory} · ${project.role}`,
          tabId: `project:${project.id}`,
        });
      }
    }

    for (const exp of EXPERIENCES) {
      const hay = [
        exp.badge,
        exp.role,
        exp.organization,
        exp.period,
        ...(exp.skills || []),
        ...(exp.bullets || []),
        ...(exp.phases ? exp.phases.map((p) => `${p.title} ${p.detail}`) : []),
      ]
        .join(" ")
        .toLowerCase();
      if (hay.includes(q)) {
        results.push({
          key: `exp-${exp.id}`,
          kind: "PENGALAMAN",
          title: exp.organization,
          meta: `${exp.role} · ${exp.period}`,
          tabId: "pengalaman",
        });
      }
    }

    for (const cat of SKILL_CATALOG) {
      const matchedSkills = cat.skills.filter((s) =>
        s.toLowerCase().includes(q)
      );
      if (matchedSkills.length > 0 || cat.title.toLowerCase().includes(q)) {
        results.push({
          key: `skill-${cat.code}`,
          kind: "SKILL",
          title: matchedSkills.length > 0 ? matchedSkills.join(", ") : cat.title,
          meta: `Katalog ${cat.title}`,
          tabId: "profil",
        });
      }
    }

    return results.slice(0, 7);
  }, [searchQuery]);

  const featuredProjects = useMemo(
    () => PROJECTS.filter((project) => project.featured),
    []
  );

  const handleSpeedDial = (tile) => {
    if (tile.actionType === "tab") {
      onOpenTab(tile.tabId);
    } else if (tile.actionType === "copy-email") {
      onCopyEmail();
    }
  };

  return (
    <div className="w-full">
      {/* Charcoal Sub-Header Strip */}
      <div className="bg-[#1A1917] border-b-4 border-[#C44D2B]">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-3 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onOpenTab("home")}
          suppressHydrationWarning
          className="font-display text-lg sm:text-xl tracking-wide text-[#C44D2B] hover:text-[#E06844] transition-colors text-left"
        >
          FERDY LEOZA&apos;S INTERNET ARCHIVE
        </button>

        <div className="flex flex-wrap items-center gap-3 sm:gap-5">
          <nav
            aria-label="Navigasi cepat beranda"
            className="flex flex-wrap items-center gap-x-3.5 gap-y-1 sm:gap-4 font-mono text-xs"
          >
            <button
              type="button"
              onClick={() => onOpenTab("home")}
              suppressHydrationWarning
              className="text-[#E06844] underline underline-offset-4 font-medium py-1.5"
            >
              beranda
            </button>
            <button
              type="button"
              onClick={() => onOpenTab("karya")}
              suppressHydrationWarning
              className="text-[#FAF6EE] hover:text-[#E06844] transition-colors py-1.5"
            >
              arsip karya
            </button>
            <button
              type="button"
              onClick={() => onOpenTab("pengalaman")}
              suppressHydrationWarning
              className="text-[#FAF6EE] hover:text-[#E06844] transition-colors py-1.5"
            >
              pengalaman
            </button>
            <button
              type="button"
              onClick={() => onOpenTab("profil")}
              suppressHydrationWarning
              className="text-[#FAF6EE] hover:text-[#E06844] transition-colors py-1.5"
            >
              profil &amp; kontak
            </button>
          </nav>

          <div className="hidden md:flex items-center gap-1.5">
            <button
              type="button"
              onClick={onCopyEmail}
              aria-label="Salin alamat email Muhammad Ferdy Leoza"
              suppressHydrationWarning
              className="h-9 w-9 inline-flex items-center justify-center bg-[#C44D2B] text-[#FFFFFF] border border-[#1A1917] hover:bg-[#B34222] transition-colors"
            >
              <MailMark className="w-4 h-4" />
            </button>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Buka profil LinkedIn"
              className="h-9 w-9 inline-flex items-center justify-center bg-[#C44D2B] text-[#FFFFFF] border border-[#1A1917] hover:bg-[#B34222] transition-colors"
            >
              <LinkedinMark className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Buka profil GitHub"
              className="h-9 w-9 inline-flex items-center justify-center bg-[#C44D2B] text-[#FFFFFF] border border-[#1A1917] hover:bg-[#B34222] transition-colors"
            >
              <GithubMark className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.cvPath}
              download={PROFILE.cvDownloadName}
              aria-label="Unduh CV ATS PDF"
              className="h-9 w-9 inline-flex items-center justify-center bg-[#C44D2B] text-[#FFFFFF] border border-[#1A1917] hover:bg-[#B34222] transition-colors"
            >
              <DownloadMark className="w-4 h-4" />
            </a>
          </div>
        </div>
        </div>
      </div>

      {/* Terracotta Retro Duotone Search Engine & Poster Hero */}
      <section
        aria-labelledby="poster-hero-heading"
        className="poster-terracotta relative pt-7 sm:pt-9 pb-20 sm:pb-24"
      >
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div
          className="hidden sm:flex items-center justify-between font-mono text-[11px] text-[#FAF6EE]/90 mb-5"
          aria-hidden="true"
        >
          <span>PORTFOLIO SEARCH ENGINE · MUHAMMAD FERDY LEOZA</span>
          <span>D4 TEKNIK INFORMATIKA ULBI · BANDUNG, ID</span>
        </div>

        {/* Central Portfolio Search Engine Bar + Quick Search Chips */}
        <div className="max-w-3xl mx-auto relative z-20 mb-7 space-y-2.5">
          <label htmlFor="beranda-live-search" className="sr-only">
            Cari proyek, skill, atau pengalaman secara langsung
          </label>
          <div className="flex items-center bg-[#FAF6EE] border-2 border-[#1A1917] shadow-[4px_4px_0px_#1A1917]">
            <span className="pl-4 text-[#57534A]">
              <SearchMark className="w-4 h-4" />
            </span>
            <input
              id="beranda-live-search"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Cari proyek, skill, atau pengalaman (cth: Next.js, Flutter, SMKI, UCP)..."
              suppressHydrationWarning
              className="w-full min-h-[48px] px-3.5 py-2.5 bg-transparent font-mono text-xs sm:text-sm text-[#1A1917] placeholder:text-[#57534A] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                suppressHydrationWarning
                className="min-h-[48px] px-3.5 font-mono text-xs text-[#57534A] hover:text-[#1A1917] border-l border-[#1A1917]/25"
              >
                Bersihkan
              </button>
            )}
          </div>

          {/* Quick Search Chips */}
          <div
            aria-label="Kata kunci pencarian cepat"
            className="flex flex-wrap items-center justify-center gap-1.5"
          >
            <span className="font-mono text-[11px] text-[#FAF6EE] mr-1">
              Cari cepat:
            </span>
            {QUICK_SEARCH_CHIPS.map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={() => setSearchQuery(chip.query)}
                suppressHydrationWarning
                className="min-h-[32px] px-2.5 py-1 bg-[#FAF6EE] border-[1.5px] border-[#1A1917] shadow-[2px_2px_0px_#1A1917] font-mono text-[11px] font-medium text-[#1A1917] hover:bg-[#ECE5D6] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
              >
                {chip.label}
              </button>
            ))}
          </div>

          {/* Instant Live Search Results Panel */}
          {searchQuery.trim().length > 0 && (
            <div
              role="region"
              aria-label="Hasil pencarian langsung"
              className="mt-2 bg-[#FAF6EE] border-2 border-[#1A1917] shadow-[5px_5px_0px_#1A1917] divide-y divide-[#1A1917]/20"
            >
              {searchResults.length === 0 ? (
                <div className="p-4 text-left font-mono text-xs text-[#57534A]">
                  Tidak ada entri yang cocok dengan &quot;{searchQuery}&quot;. Coba{" "}
                  <strong>Next.js</strong>, <strong>Flutter</strong>,{" "}
                  <strong>SMKI</strong>, <strong>UCP</strong>, atau{" "}
                  <strong>Magang</strong>.
                </div>
              ) : (
                searchResults.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => {
                      onOpenTab(item.tabId);
                      setSearchQuery("");
                    }}
                    suppressHydrationWarning
                    className="w-full min-h-[44px] px-4 py-2.5 text-left flex items-center justify-between gap-3 hover:bg-[#ECE5D6] transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="font-sans text-sm font-semibold text-[#1A1917] truncate">
                        {item.title}
                      </p>
                      <p className="font-mono text-[11px] text-[#57534A] truncate">
                        {item.meta}
                      </p>
                    </div>
                    <span className="shrink-0 px-2 py-0.5 bg-[#1A1917] text-[#FAF6EE] font-mono text-[10px]">
                      {item.kind}
                    </span>
                  </button>
                ))
              )}
            </div>
          )}
        </div>

        {/* Bold Framed Poster Banner (HI, I'M FERDY!) */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-[#C44D2B] border-[5px] border-[#1A1917] shadow-[7px_7px_0px_#1A1917] px-5 sm:px-10 py-6 sm:py-8 text-center">
            <h1
              id="poster-hero-heading"
              className="font-display text-4xl sm:text-5xl md:text-6xl tracking-tight text-[#FFFFFF] leading-none"
            >
              HI, I&apos;M FERDY!
            </h1>
            <p className="mt-3.5 font-mono text-xs sm:text-sm font-medium text-[#FFFFFF] tracking-wide">
              {PROFILE.headlineRole}
            </p>
          </div>
        </div>

        {/* 10 Speed Dial Tiles Row */}
        <div
          aria-label="Pintasan Speed Dial"
          className="w-full mt-7 grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2.5"
        >
          {SPEED_DIAL_TILES.map((tile) =>
            tile.actionType === "external" ? (
              <a
                key={tile.label}
                href={tile.href}
                target="_blank"
                rel="noopener noreferrer"
                className="speed-dial-tile w-full min-h-[68px] px-2 py-2 flex flex-col items-center justify-center gap-1 text-center"
              >
                <span className="font-mono text-[10px] font-semibold px-1.5 py-0.5 bg-[#ECE5D6] border border-[#1A1917] text-[#1A1917]">
                  {tile.shortCode}
                </span>
                <span className="font-mono text-[11px] font-medium text-[#1A1917]">
                  {tile.label}
                </span>
              </a>
            ) : (
              <button
                key={tile.label}
                type="button"
                onClick={() => handleSpeedDial(tile)}
                suppressHydrationWarning
                className="speed-dial-tile w-full min-h-[68px] px-2 py-2 flex flex-col items-center justify-center gap-1 text-center"
              >
                <span className="font-mono text-[10px] font-semibold px-1.5 py-0.5 bg-[#ECE5D6] border border-[#1A1917] text-[#1A1917]">
                  {tile.shortCode}
                </span>
                <span className="font-mono text-[11px] font-medium text-[#1A1917]">
                  {tile.label}
                </span>
              </button>
            )
          )}
        </div>
        </div>

        {/* Diagonal Slanted Divider Cutting Into Dark Charcoal Band */}
        <div
          className="absolute inset-x-0 bottom-0 h-14 sm:h-20 pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1200 100"
            preserveAspectRatio="none"
            className="w-full h-full block"
          >
            <polygon points="0,84 1200,8 1200,24 0,100" fill="#FAF6EE" />
            <polygon points="0,98 1200,22 1200,100 0,100" fill="#1A1917" />
          </svg>
        </div>
      </section>

      {/* Slanted Dark Charcoal Feed Section: ARSIP KARYA */}
      <section
        aria-labelledby="featured-works-heading"
        className="poster-charcoal pt-6 sm:pt-8 pb-12 sm:pb-16 text-[#FAF6EE]"
      >
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center mb-9">
            <p className="font-mono text-xs text-[#E8E1D3] tracking-widest uppercase mb-2">
              FEED PORTOFOLIO · KLIK KARTU UNTUK MEMBUKA TAB STUDI KASUS
            </p>
            <h2
              id="featured-works-heading"
              className="font-display text-4xl sm:text-5xl md:text-6xl tracking-tight text-[#FAF6EE] leading-none"
            >
              ARSIP KARYA
            </h2>
            <div className="max-w-md mx-auto mt-2" aria-hidden="true">
              <svg viewBox="0 0 420 26" fill="none" className="w-full h-6">
                <path
                  d="M6 10 C 110 5, 290 6, 414 12"
                  stroke="#C44D2B"
                  strokeWidth="4.5"
                  strokeLinecap="square"
                />
                <path
                  d="M42 20 C 160 15, 285 16, 392 21"
                  stroke="#C44D2B"
                  strokeWidth="3.5"
                  strokeLinecap="square"
                />
              </svg>
            </div>
          </div>

          {/* Featured Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {featuredProjects.map((project, index) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onOpenTab(`project:${project.id}`)}
                aria-label={`Buka tab studi kasus ${project.title}`}
                suppressHydrationWarning
                className={`archive-card-on-dark text-left p-5 flex flex-col justify-between gap-4 ${
                  index === 0 ? "md:col-span-2" : ""
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#1A1917]/25">
                    <span className="font-mono text-[11px] font-semibold text-[#57534A]">
                      {project.catalogNumber} · {project.context}
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {project.isNda && (
                        <span className="px-2 py-0.5 bg-[#ECE5D6] border border-[#1A1917]/60 font-mono text-[10px] font-medium text-[#57534A]">
                          [Disamarkan / NDA]
                        </span>
                      )}
                      <span
                        className={`px-2 py-0.5 font-mono text-[10px] font-semibold uppercase ${
                          ACCENT_TAG[project.accentKey] || ACCENT_TAG.cobalt
                        }`}
                      >
                        {project.primaryCategory}
                      </span>
                    </div>
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1A1917] leading-snug">
                    {project.title}
                  </h3>

                  <p className="font-sans text-sm text-[#57534A] leading-relaxed">
                    {project.summary}
                  </p>

                  {index === 0 && (
                    <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div className="p-3 bg-[#ECE5D6] border border-[#1A1917] space-y-1">
                        <p className="font-mono text-[10px] font-semibold uppercase text-[#2A4E6C]">
                          Fullstack · Sub-Modul A &amp; B
                        </p>
                        <p className="font-sans text-xs text-[#1A1917] leading-snug">
                          Analisis kebutuhan, UML &amp; ERD, implementasi database hingga frontend, dan QA testing mandiri.
                        </p>
                      </div>
                      <div className="p-3 bg-[#F4EFE4] border border-[#1A1917] space-y-1">
                        <p className="font-mono text-[10px] font-semibold uppercase text-[#B34222]">
                          UI/UX · Redesain Modul SMKI
                        </p>
                        <p className="font-sans text-xs text-[#1A1917] leading-snug">
                          Heuristic Evaluation, survei pengguna internal, Design System Figma, dan komparasi wireframe generik.
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-3 pt-2 border-t border-[#1A1917]/20">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 4).map((techItem) => (
                      <span
                        key={techItem}
                        className="px-2 py-0.5 bg-[#ECE5D6] border border-[#1A1917] font-mono text-[11px] text-[#1A1917]"
                      >
                        {techItem}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between font-mono text-xs font-semibold text-[#1A1917]">
                    <span className="underline underline-offset-4">
                      Buka di Tab Baru
                    </span>
                    <span className="text-[#57534A]" aria-hidden="true">
                      {project.url}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-9 pt-7 border-t border-[#FAF6EE]/20 flex flex-wrap items-center justify-between gap-4">
            <p className="font-mono text-xs text-[#E8E1D3]">
              Total {PROJECTS.length} proyek terdokumentasi lintas web, mobile, UI/UX, dan analisis sistem.
            </p>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => onOpenTab("karya")}
                suppressHydrationWarning
                className="btn-mechanical btn-rust border-[#FAF6EE]"
              >
                <span>Buka Semua 7 Karya</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenTab("pengalaman")}
                suppressHydrationWarning
                className="btn-mechanical btn-paper"
              >
                <span>Pengalaman &amp; Magang</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenTab("profil")}
                suppressHydrationWarning
                className="btn-mechanical btn-paper"
              >
                <span>Profil, Skill &amp; Kontak</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
