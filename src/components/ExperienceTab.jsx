"use client";

import React from "react";
import { EDUCATION, EXPERIENCES } from "@/data/portfolio";

const PHASE_ACCENT = {
  cobalt: "border-[#2A4E6C] text-[#2A4E6C]",
  rust: "border-[#B34222] text-[#B34222]",
  pine: "border-[#355E4B] text-[#355E4B]",
};

export default function ExperienceTab({ onOpenTab }) {
  return (
    <section
      aria-labelledby="judul-tab-pengalaman"
      className="px-4 sm:px-8 py-8 sm:py-10 max-w-5xl mx-auto space-y-9"
    >
      {/* Section Header */}
      <div className="pb-6 border-b-2 border-[#1A1917] flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="font-mono text-xs font-semibold text-[#B34222]">
            § 02 / REKAM JEJAK · FERDY://PENGALAMAN
          </p>
          <h1
            id="judul-tab-pengalaman"
            className="font-serif text-3xl sm:text-4xl font-semibold text-[#1A1917] tracking-tight"
          >
            Pengalaman Magang,{" "}
            <em className="italic font-medium text-[#355E4B]">
              Organisasi &amp; Pendidikan
            </em>
          </h1>
        </div>
        <p className="font-sans text-sm text-[#57534A] max-w-md leading-relaxed">
          Diurutkan kronologis dari pengalaman profesional terbaru di Diskominfo
          Provinsi Jawa Barat hingga rekam jejak kepemimpinan kampus di ULBI.
        </p>
      </div>

      {/* Chronological Ledger */}
      <ol className="space-y-7">
        {EXPERIENCES.map((exp) => (
          <li
            key={exp.id}
            className="archive-card overflow-hidden"
          >
            {/* Top indicator strip */}
            <div
              className={`px-5 sm:px-6 py-2.5 border-b-[1.5px] border-[#1A1917] flex flex-wrap items-center justify-between gap-2 font-mono text-xs ${
                exp.id === "diskominfo-jabar"
                  ? "bg-[#1A1917] text-[#FAF6EE]"
                  : "bg-[#ECE5D6] text-[#1A1917]"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span className="font-semibold">{exp.entryNo}</span>
                <span
                  className={`px-2 py-0.5 text-[10px] font-semibold uppercase ${
                    exp.id === "diskominfo-jabar"
                      ? "bg-[#C44D2B] text-[#FFFFFF]"
                      : "bg-[#FAF6EE] text-[#1A1917] border border-[#1A1917]"
                  }`}
                >
                  {exp.badge}
                </span>
              </div>
              <span>
                {exp.period} · {exp.location}
              </span>
            </div>

            <div className="p-5 sm:p-7 space-y-5">
              {/* Role & Organization */}
              <div className="space-y-1.5">
                <h2 className="font-serif text-2xl sm:text-[1.7rem] font-semibold text-[#1A1917] leading-snug">
                  {exp.organization}
                </h2>
                <p className="font-sans text-sm sm:text-base font-medium text-[#2A4E6C]">
                  {exp.role}
                </p>
                {exp.isNda && (
                  <p className="font-mono text-[11px] text-[#57534A]">
                    [NDA / Disamarkan] Nama aplikasi internal, kode modul, dan
                    data instansi disamarkan sesuai kerahasiaan instansi.
                  </p>
                )}
              </div>

              {/* 3-Phase Internship Breakdown for Diskominfo Jabar */}
              {exp.phases && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                  {exp.phases.map((phase) => (
                    <div
                      key={phase.code}
                      className="p-4 border-[1.5px] border-[#1A1917] bg-[#F4EFE4] space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#1A1917]/25">
                        <span
                          className={`px-2 py-0.5 border bg-[#FAF6EE] font-mono text-[10px] font-semibold ${
                            PHASE_ACCENT[phase.accentKey] || PHASE_ACCENT.cobalt
                          }`}
                        >
                          {phase.code}
                        </span>
                        <span className="font-mono text-[11px] font-semibold text-[#1A1917]">
                          {phase.title}
                        </span>
                      </div>
                      <p className="font-sans text-xs sm:text-[13px] leading-[1.68] text-[#1A1917]">
                        {phase.detail}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Standard Bullet List for Organization & Committee */}
              {exp.bullets && (
                <ul className="space-y-2.5 border-l-2 border-[#1A1917] pl-4">
                  {exp.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="font-sans text-sm leading-[1.68] text-[#1A1917]"
                    >
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}

              {/* Direct Case Study Shortcuts for Diskominfo Internship */}
              {exp.relatedProjectIds && exp.relatedProjectIds.length > 0 && (
                <div className="pt-2 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => onOpenTab("project:aptika-smki")}
                    suppressHydrationWarning
                    className="btn-mechanical btn-rust"
                  >
                    <span>Buka Studi Kasus: SMKI [NDA]</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenTab("project:spbe-ucp")}
                    suppressHydrationWarning
                    className="btn-mechanical btn-paper"
                  >
                    <span>Buka Studi Kasus: SPBE [NDA]</span>
                  </button>
                </div>
              )}

              {/* Monospace Tags */}
              <div className="pt-3 border-t border-[#1A1917]/20 flex flex-wrap gap-1.5">
                {exp.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 bg-[#ECE5D6] border border-[#1A1917] font-mono text-[11px] text-[#1A1917]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ol>

      {/* Education Record Block */}
      <div className="archive-card p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[#1A1917]/25">
          <p className="font-mono text-xs font-semibold text-[#2A4E6C]">
            CATATAN PENDIDIKAN · EDU-01
          </p>
          <span className="font-mono text-xs text-[#57534A]">
            {EDUCATION.period} · {EDUCATION.location}
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-serif text-2xl font-semibold text-[#1A1917]">
              {EDUCATION.institution}
            </h2>
            <p className="font-sans text-sm text-[#57534A]">
              {EDUCATION.degree}
            </p>
          </div>
          <div className="shrink-0 px-4 py-2.5 bg-[#ECE5D6] border-[1.5px] border-[#1A1917] text-left sm:text-right">
            <p className="font-mono text-[10px] uppercase text-[#57534A]">
              IPK / GPA
            </p>
            <p className="font-mono text-lg font-semibold text-[#1A1917]">
              {EDUCATION.gpa}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

