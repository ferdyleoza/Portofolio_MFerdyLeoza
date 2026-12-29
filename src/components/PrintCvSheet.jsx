import React from "react";
import {
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_CATALOG,
} from "@/data/portfolio";

/* Clean A4 printable CV rendered exclusively in @media print without browser chrome */
export default function PrintCvSheet() {
  return (
    <div className="print-only-cv bg-white text-[#1A1917] max-w-[210mm] mx-auto p-2 space-y-5">
      <header className="border-b-2 border-[#1A1917] pb-3 space-y-1">
        <h1 className="font-serif text-2xl font-bold text-[#1A1917]">
          {PROFILE.fullName}
        </h1>
        <p className="font-sans text-xs font-semibold text-[#57534A]">
          {PROFILE.headlineRole}
        </p>
        <p className="font-mono text-[10px] text-[#57534A]">
          {PROFILE.location} | {PROFILE.email} | {PROFILE.phoneDisplay} |{" "}
          {PROFILE.github} | {PROFILE.website}
        </p>
      </header>

      <section className="print-break-avoid space-y-1">
        <h2 className="font-mono text-xs font-bold uppercase border-b border-[#1A1917] pb-0.5">
          Ringkasan Profil
        </h2>
        <p className="font-sans text-[11px] leading-relaxed">{PROFILE.summary}</p>
      </section>

      <section className="print-break-avoid space-y-1">
        <h2 className="font-mono text-xs font-bold uppercase border-b border-[#1A1917] pb-0.5">
          Pendidikan
        </h2>
        <div className="flex justify-between font-sans text-[11px]">
          <strong>{EDUCATION.institution}</strong>
          <span className="font-mono">{EDUCATION.period}</span>
        </div>
        <p className="font-sans text-[11px]">
          {EDUCATION.degree} | IPK / GPA: {EDUCATION.gpa}
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-mono text-xs font-bold uppercase border-b border-[#1A1917] pb-0.5">
          Pengalaman Profesional &amp; Organisasi
        </h2>
        {EXPERIENCES.map((exp) => (
          <div key={exp.id} className="print-break-avoid space-y-1">
            <div className="flex justify-between font-sans text-[11px]">
              <strong>
                {exp.organization} ({exp.role})
              </strong>
              <span className="font-mono">{exp.period}</span>
            </div>
            {exp.isNda && (
              <p className="font-mono text-[9.5px] text-[#57534A]">
                [NDA / Disamarkan] Detail sistem internal disamarkan sesuai kerahasiaan instansi.
              </p>
            )}
            {exp.phases && (
              <ul className="list-disc pl-4 space-y-0.5 font-sans text-[10.5px] leading-snug">
                {exp.phases.map((p) => (
                  <li key={p.code}>
                    <strong>
                      {p.title} ({p.code}):
                    </strong>{" "}
                    {p.detail}
                  </li>
                ))}
              </ul>
            )}
            {exp.bullets && (
              <ul className="list-disc pl-4 space-y-0.5 font-sans text-[10.5px] leading-snug">
                {exp.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </section>

      <section className="space-y-2">
        <h2 className="font-mono text-xs font-bold uppercase border-b border-[#1A1917] pb-0.5">
          Proyek Terpilih
        </h2>
        {PROJECTS.map((project) => (
          <div key={project.id} className="print-break-avoid space-y-0.5">
            <div className="flex justify-between font-sans text-[11px]">
              <strong>
                {project.title}
                {project.isNda ? " [NDA / Disamarkan]" : ""}
              </strong>
              <span className="font-mono text-[10px]">{project.role}</span>
            </div>
            <p className="font-sans text-[10.5px] leading-snug">
              {project.summary}
            </p>
            <p className="font-mono text-[9.5px] text-[#57534A]">
              Tech: {project.tech.join(", ")}
            </p>
          </div>
        ))}
      </section>

      <section className="print-break-avoid space-y-1.5">
        <h2 className="font-mono text-xs font-bold uppercase border-b border-[#1A1917] pb-0.5">
          Skills &amp; Knowledges
        </h2>
        {SKILL_CATALOG.map((group) => (
          <p key={group.code} className="font-sans text-[10.5px]">
            <strong>{group.title}:</strong> {group.skills.join(", ")}
          </p>
        ))}
      </section>
    </div>
  );
}

