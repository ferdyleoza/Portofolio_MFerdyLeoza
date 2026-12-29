"use client";

import React from "react";
import { EDUCATION, EXPERIENCES } from "@/data/portfolio";

const PHASE_ACCENT = {
  cobalt: "border-[#2A4E6C] text-[#2A4E6C]",
  rust: "border-[#B34222] text-[#B34222]",
  pine: "border-[#355E4B] text-[#355E4B]",
};

export default function ExperienceTab({ onOpenTab }) {
  const [internship, ...otherExperiences] = EXPERIENCES;

  return (
    <section
      aria-labelledby="judul-tab-pengalaman"
      className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-10 space-y-8"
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
        <p className="font-sans text-sm text-[#57534A] max-w-lg leading-relaxed">
          Riwayat magang, organisasi kampus di ULBI, dan pendidikan.
        </p>
      </div>

      {/* EXP-01: Internship Full-Width 3-Role Feature Card */}
      {internship && (
        <article className="archive-card overflow-hidden">
          <div className="px-5 sm:px-7 py-2.5 border-b-[1.5px] border-[#1A1917] flex flex-wrap items-center justify-between gap-2 font-mono text-xs bg-[#1A1917] text-[#FAF6EE]">
            <div className="flex items-center gap-2.5">
              <span className="font-semibold">{internship.entryNo}</span>
              <span className="px-2 py-0.5 text-[10px] font-semibold uppercase bg-[#C44D2B] text-[#FFFFFF]">
                {internship.badge}
              </span>
            </div>
            <span>
              {internship.period} · {internship.location}
            </span>
          </div>

          <div className="p-5 sm:p-7 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="space-y-1.5 max-w-3xl">
                <h2 className="font-serif text-2xl sm:text-[1.8rem] font-semibold text-[#1A1917] leading-snug">
                  {internship.organization}
                </h2>
                <p className="font-sans text-sm sm:text-base font-medium text-[#2A4E6C]">
                  {internship.role}
                </p>
                {internship.isNda && (
                  <p className="font-mono text-[11px] text-[#57534A]">
                    Detail sistem internal disamarkan untuk menjaga kerahasiaan instansi.
                  </p>
                )}
              </div>

              <div className="flex flex-wrap gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => onOpenTab("project:aptika-smki")}
                  suppressHydrationWarning
                  className="btn-mechanical btn-rust"
                >
                  <span>Buka Studi Kasus: Modul SMKI</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenTab("project:spbe-ucp")}
                  suppressHydrationWarning
                  className="btn-mechanical btn-paper"
                >
                  <span>Buka Studi Kasus: Analisis SPBE</span>
                </button>
              </div>
            </div>

            {internship.phases && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">
                {internship.phases.map((phase) => (
                  <div
                    key={phase.code}
                    className="p-4 sm:p-5 border-[1.5px] border-[#1A1917] bg-[#F4EFE4] space-y-2.5"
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
                    <p className="font-sans text-xs sm:text-[13.5px] leading-[1.7] text-[#1A1917]">
                      {phase.detail}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div className="pt-3 border-t border-[#1A1917]/20 flex flex-wrap gap-1.5">
              {internship.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 py-1 bg-[#ECE5D6] border border-[#1A1917] font-mono text-[11px] text-[#1A1917]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </article>
      )}

      {/* EXP-02 & EXP-03: Balanced 2-Column Desktop Grid (1-Column on Mobile) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {otherExperiences.map((exp) => (
          <article
            key={exp.id}
            className="archive-card overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="px-5 sm:px-6 py-2.5 border-b-[1.5px] border-[#1A1917] flex flex-wrap items-center justify-between gap-2 font-mono text-xs bg-[#ECE5D6] text-[#1A1917]">
                <div className="flex items-center gap-2.5">
                  <span className="font-semibold">{exp.entryNo}</span>
                  <span className="px-2 py-0.5 text-[10px] font-semibold uppercase bg-[#FAF6EE] text-[#1A1917] border border-[#1A1917]">
                    {exp.badge}
                  </span>
                </div>
                <span>
                  {exp.period} · {exp.location}
                </span>
              </div>

              <div className="p-5 sm:p-6 space-y-4">
                <div className="space-y-1">
                  <h2 className="font-serif text-2xl font-semibold text-[#1A1917] leading-snug">
                    {exp.organization}
                  </h2>
                  <p className="font-sans text-sm font-medium text-[#2A4E6C]">
                    {exp.role}
                  </p>
                </div>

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
              </div>
            </div>

            <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3 border-t border-[#1A1917]/20 flex flex-wrap gap-1.5">
              {exp.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 py-1 bg-[#ECE5D6] border border-[#1A1917] font-mono text-[11px] text-[#1A1917]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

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
          <div className="shrink-0 px-5 py-2.5 bg-[#ECE5D6] border-[1.5px] border-[#1A1917] text-left sm:text-right">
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
