"use client";

import React, { useMemo, useState } from "react";
import { PROJECT_CATEGORIES, PROJECTS } from "@/data/portfolio";

const ACCENT_BAR = {
  rust: "bg-[#C44D2B]",
  cobalt: "bg-[#2A4E6C]",
  pine: "bg-[#355E4B]",
  ochre: "bg-[#B38534]",
};

export default function ProjectsTab({ onOpenTab }) {
  const [activeCategory, setActiveCategory] = useState("semua");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "semua") return PROJECTS;
    return PROJECTS.filter((project) =>
      project.categories.includes(activeCategory)
    );
  }, [activeCategory]);

  const categoryCounts = useMemo(() => {
    const counts = { semua: PROJECTS.length };
    for (const cat of PROJECT_CATEGORIES) {
      if (cat.id === "semua") continue;
      counts[cat.id] = PROJECTS.filter((p) => p.categories.includes(cat.id)).length;
    }
    return counts;
  }, []);

  return (
    <section
      aria-labelledby="judul-tab-karya"
      className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-10"
    >
      {/* Editorial Header */}
      <div className="pb-6 border-b-2 border-[#1A1917] flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="font-mono text-xs font-semibold text-[#2A4E6C]">
            § 01 / KATALOG ARSIP KARYA · FERDY://KARYA
          </p>
          <h1
            id="judul-tab-karya"
            className="font-serif text-3xl sm:text-4xl font-semibold text-[#1A1917] tracking-tight"
          >
            Arsip Proyek{" "}
            <em className="italic font-medium text-[#B34222]">
              Magang &amp; Pengembangan
            </em>
          </h1>
        </div>
        <p className="font-sans text-sm text-[#57534A] max-w-lg leading-relaxed">
          Kumpulan proyek pengembangan web, mobile, UI/UX, dan analisis sistem.
          Klik kartu untuk membuka detail di tab baru.
        </p>
      </div>

      {/* Category Filter Toolbar */}
      <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Filter kategori proyek"
          className="flex flex-wrap gap-2"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category.id)}
                suppressHydrationWarning
                className={`btn-tab ${isActive ? "btn-tab-active" : ""}`}
              >
                <span>{category.label}</span>
                <span className="ml-1.5 opacity-80">
                  [{categoryCounts[category.id] || 0}]
                </span>
              </button>
            );
          })}
        </div>

        <p className="font-mono text-xs text-[#57534A]" aria-live="polite">
          Menampilkan {filteredProjects.length} dari {PROJECTS.length} entri
        </p>
      </div>

      {/* Responsive 1 / 2 / 3-Column Project Grid */}
      {filteredProjects.length === 0 ? (
        <div className="mt-8 archive-card p-8 text-center space-y-3">
          <p className="font-mono text-xs uppercase text-[#57534A]">
            ARSIP KOSONG
          </p>
          <p className="font-sans text-sm text-[#1A1917]">
            Belum ada proyek tercatat pada kategori ini.
          </p>
          <button
            type="button"
            onClick={() => setActiveCategory("semua")}
            suppressHydrationWarning
            className="btn-mechanical btn-paper"
          >
            Tampilkan Semua Proyek
          </button>
        </div>
      ) : (
        <div className="mt-7 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => {
            const isLeadFeatured = activeCategory === "semua" && index === 0;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => onOpenTab(`project:${project.id}`)}
                aria-label={`Buka tab detail ${project.title}`}
                suppressHydrationWarning
                className={`archive-card archive-card-interactive text-left flex flex-col justify-between overflow-hidden ${
                  isLeadFeatured ? "md:col-span-2 xl:col-span-3" : ""
                }`}
              >
                <div
                  className={`h-1.5 w-full ${
                    ACCENT_BAR[project.accentKey] || ACCENT_BAR.cobalt
                  } border-b border-[#1A1917]`}
                  aria-hidden="true"
                />

                {isLeadFeatured ? (
                  /* 2-Side Wide Editorial Layout for Lead Featured Project */
                  <div className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start flex-1">
                    <div className="lg:col-span-7 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#1A1917]/20">
                        <span className="font-mono text-[11px] font-semibold text-[#57534A]">
                          {project.catalogNumber} · {project.context}
                        </span>
                        <div className="flex flex-wrap gap-1">
                          {project.isNda && (
                            <span className="px-2 py-0.5 bg-[#ECE5D6] border border-[#1A1917]/60 font-mono text-[10px] font-medium text-[#57534A]">
                              [Disamarkan / NDA]
                            </span>
                          )}
                          {project.categories.map((cat) => (
                            <span
                              key={cat}
                              className="px-2 py-0.5 bg-[#ECE5D6] border border-[#1A1917] font-mono text-[10px] font-semibold uppercase text-[#1A1917]"
                            >
                              {cat}
                            </span>
                          ))}
                        </div>
                      </div>

                      <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1A1917] leading-snug">
                        {project.title}
                      </h2>

                      <p className="font-mono text-xs text-[#2A4E6C] font-medium">
                        Peran: {project.role}
                      </p>

                      <p className="font-sans text-sm sm:text-[15px] text-[#57534A] leading-[1.7] max-w-2xl">
                        {project.summary}
                      </p>
                    </div>

                    <div className="lg:col-span-5 lg:border-l lg:border-[#1A1917]/25 lg:pl-7 flex flex-col justify-between h-full gap-4">
                      <div className="space-y-2">
                        <p className="font-mono text-[11px] font-semibold uppercase text-[#1A1917]">
                          Sorotan Utama
                        </p>
                        <ul className="space-y-1.5 font-sans text-xs leading-relaxed text-[#57534A] list-disc pl-4">
                          {project.highlights.slice(0, 2).map((hl) => (
                            <li key={hl}>{hl}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-3 pt-3 border-t border-[#1A1917]/20">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tech.map((item) => (
                            <span
                              key={item}
                              className="px-2 py-0.5 bg-[#ECE5D6] border border-[#1A1917]/75 font-mono text-[11px] text-[#1A1917]"
                            >
                              {item}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center justify-between font-mono text-xs font-semibold text-[#1A1917]">
                          <span className="underline underline-offset-4">
                            Buka Tab Studi Kasus
                          </span>
                          <span className="text-[#57534A]" aria-hidden="true">
                            {project.url}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Standard Card for Grid Items */
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#1A1917]/20">
                        <span className="font-mono text-[11px] font-semibold text-[#57534A]">
                          {project.catalogNumber} · {project.context}
                        </span>
                        <div className="flex flex-wrap gap-1">
                          {project.isNda && (
                            <span className="px-2 py-0.5 bg-[#ECE5D6] border border-[#1A1917]/60 font-mono text-[10px] font-medium text-[#57534A]">
                              [Disamarkan / NDA]
                            </span>
                          )}
                          {project.categories.map((cat) => (
                            <span
                              key={cat}
                              className="px-2 py-0.5 bg-[#ECE5D6] border border-[#1A1917] font-mono text-[10px] font-semibold uppercase text-[#1A1917]"
                            >
                              {cat}
                            </span>
                          ))}
                        </div>
                      </div>

                      <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#1A1917] leading-snug">
                        {project.title}
                      </h2>

                      <p className="font-mono text-xs text-[#2A4E6C] font-medium">
                        Peran: {project.role}
                      </p>

                      <p className="font-sans text-sm text-[#57534A] leading-[1.68]">
                        {project.summary}
                      </p>
                    </div>

                    <div className="space-y-3 pt-3 border-t border-[#1A1917]/20">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.map((item) => (
                          <span
                            key={item}
                            className="px-2 py-0.5 bg-[#ECE5D6] border border-[#1A1917]/75 font-mono text-[11px] text-[#1A1917]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between font-mono text-xs font-semibold text-[#1A1917]">
                        <span className="underline underline-offset-4">
                          Buka Tab Studi Kasus
                        </span>
                        <span className="text-[#57534A]" aria-hidden="true">
                          {project.url}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
