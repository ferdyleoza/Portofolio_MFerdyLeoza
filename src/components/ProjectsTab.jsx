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
      className="px-4 sm:px-8 py-8 sm:py-10 max-w-5xl mx-auto"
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
        <p className="font-sans text-sm text-[#57534A] max-w-md leading-relaxed">
          Gabungan 5 proyek publik CV dan 2 studi kasus magang Diskominfo versi
          NDA (disamarkan). Klik kartu untuk membuka tab studi kasus tersendiri.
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

      {/* Project Grid or Empty State */}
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
            className="btn-mechanical btn-paper"
          >
            Tampilkan Semua Proyek
          </button>
        </div>
      ) : (
        <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project, index) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onOpenTab(`project:${project.id}`)}
              aria-label={`Buka tab detail ${project.title}`}
              className={`archive-card archive-card-interactive text-left flex flex-col justify-between overflow-hidden ${
                activeCategory === "semua" && index === 0 ? "md:col-span-2" : ""
              }`}
            >
              <div
                className={`h-1.5 w-full ${
                  ACCENT_BAR[project.accentKey] || ACCENT_BAR.cobalt
                } border-b border-[#1A1917]`}
                aria-hidden="true"
              />

              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#1A1917]/20">
                    <span className="font-mono text-[11px] font-semibold text-[#57534A]">
                      {project.catalogNumber} · {project.context}
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {project.isNda && (
                        <span className="px-2 py-0.5 bg-[#1A1917] text-[#FAF6EE] font-mono text-[10px] font-semibold">
                          [NDA / Disamarkan]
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

                  <h2 className="font-serif text-2xl font-semibold text-[#1A1917] leading-snug">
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
            </button>
          ))}
        </div>
      )}
    </section>
  );
}

