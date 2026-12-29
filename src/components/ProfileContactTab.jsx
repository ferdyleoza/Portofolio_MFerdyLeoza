"use client";

import React, { useState } from "react";
import { EDUCATION, PROFILE, SKILL_CATALOG } from "@/data/portfolio";
import { useToast } from "./ToastProvider";
import {
  CheckMark,
  CopyMark,
  DownloadMark,
  GithubMark,
  GlobeMark,
  LinkedinMark,
  PhoneMark,
  PrintMark,
} from "./Icons";

const SKILL_BAR = {
  cobalt: "bg-[#2A4E6C]",
  rust: "bg-[#C44D2B]",
  pine: "bg-[#355E4B]",
};

export default function ProfileContactTab({ onCopyEmail, onPrintCv }) {
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [validationError, setValidationError] = useState("");

  const handleCopy = () => {
    onCopyEmail();
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (validationError) setValidationError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitStatus(null);
    setValidationError("");

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setValidationError(
        "Mohon lengkapi nama, alamat email, dan isi pesan sebelum mengirim."
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: PROFILE.web3FormsKey,
          from_name: trimmedName || "Pengunjung Portofolio",
          subject: `[Portofolio] Pesan Baru dari ${trimmedName || "Pengunjung"}`,
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
        }),
      });
      const result = await response.json();
      if (result.success) {
        setSubmitStatus("success");
        setFormData({ name: "", email: "", message: "" });
        showToast(
          "Pesan terkirim",
          "Terima kasih. Pesan Anda telah masuk ke kotak korespondensi."
        );
      } else {
        setSubmitStatus("error");
      }
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-10 space-y-10">
      {/* Profile Cover Plate */}
      <section aria-labelledby="judul-profil-kontak" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-5">
          <div className="pb-4 border-b-2 border-[#1A1917] flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-xs font-semibold text-[#2A4E6C]">
                § 03 / PROFIL, KOMPETENSI &amp; KONTAK · FERDY://PROFIL
              </p>
              <h1
                id="judul-profil-kontak"
                className="font-serif text-3xl sm:text-4xl font-semibold text-[#1A1917] mt-1"
              >
                {PROFILE.firstName}{" "}
                <em className="italic font-medium text-[#B34222]">
                  {PROFILE.lastName}
                </em>
              </h1>
            </div>
            <span className="archival-stamp">GPA {EDUCATION.gpa}</span>
          </div>

          <p className="font-mono text-xs font-medium text-[#2A4E6C]">
            {PROFILE.headlineRole}
          </p>

          <p className="font-sans text-[15px] leading-[1.72] text-[#1A1917] max-w-3xl">
            {PROFILE.summary}
          </p>

          {/* Structured Identity Ledger */}
          <dl className="grid grid-cols-1 sm:grid-cols-2 border-[1.5px] border-[#1A1917] bg-[#FAF6EE]">
            <div className="p-3.5 border-b sm:border-r border-[#1A1917]/25">
              <dt className="font-mono text-[10px] uppercase text-[#57534A]">
                Domisili
              </dt>
              <dd className="mt-1 font-sans text-sm font-medium text-[#1A1917]">
                {PROFILE.location}
              </dd>
            </div>
            <div className="p-3.5 border-b border-[#1A1917]/25">
              <dt className="font-mono text-[10px] uppercase text-[#57534A]">
                Pendidikan
              </dt>
              <dd className="mt-1 font-sans text-sm font-medium text-[#1A1917]">
                {EDUCATION.degree} · ULBI ({EDUCATION.period})
              </dd>
            </div>
            <div className="p-3.5 border-b sm:border-b-0 sm:border-r border-[#1A1917]/25">
              <dt className="font-mono text-[10px] uppercase text-[#57534A]">
                Email Resmi
              </dt>
              <dd className="mt-1 font-mono text-xs text-[#1A1917] break-all">
                {PROFILE.email}
              </dd>
            </div>
            <div className="p-3.5">
              <dt className="font-mono text-[10px] uppercase text-[#57534A]">
                Telepon / WhatsApp
              </dt>
              <dd className="mt-1 font-mono text-xs text-[#1A1917]">
                {PROFILE.phoneDisplay}
              </dd>
            </div>
          </dl>

          {/* Direct Action Row */}
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={handleCopy}
              suppressHydrationWarning
              className="btn-mechanical btn-ink"
            >
              {copied ? (
                <CheckMark className="w-3.5 h-3.5" />
              ) : (
                <CopyMark className="w-3.5 h-3.5" />
              )}
              <span>{copied ? "Email Tersalin" : "Salin Email"}</span>
            </button>
            <a
              href={PROFILE.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-mechanical btn-paper"
            >
              <PhoneMark className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
            <a
              href={PROFILE.cvPath}
              download={PROFILE.cvDownloadName}
              className="btn-mechanical btn-paper"
            >
              <DownloadMark className="w-3.5 h-3.5" />
              <span>Unduh CV ATS</span>
            </a>
            <button
              type="button"
              onClick={onPrintCv}
              suppressHydrationWarning
              className="btn-mechanical btn-paper"
            >
              <PrintMark className="w-3.5 h-3.5" />
              <span>Cetak CV PDF</span>
            </button>
          </div>
        </div>

        {/* Specimen Portrait Plate */}
        <figure className="lg:col-span-4 archive-card p-3.5 max-w-[320px] mx-auto lg:ml-auto lg:mr-0 w-full">
          <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-[#1A1917]/25 font-mono text-[11px] text-[#57534A]">
            <span className="font-semibold text-[#1A1917]">FIG. 01</span>
            <span>POTRET PENYUSUN</span>
          </div>
          <div className="w-full aspect-[4/5] border-[1.5px] border-[#1A1917] bg-[#ECE5D6] overflow-hidden">
            <img
              src={PROFILE.portraitSrc}
              alt="Potret Muhammad Ferdy Leoza"
              width={PROFILE.portraitWidth}
              height={PROFILE.portraitHeight}
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover object-[50%_20%] contrast-[1.02] saturate-[0.94]"
            />
          </div>
          <figcaption className="mt-2.5 pt-2 border-t border-[#1A1917]/25 flex items-center justify-between font-mono text-[11px]">
            <span className="font-semibold text-[#1A1917]">{PROFILE.fullName}</span>
            <span className="text-[#57534A]">ULBI</span>
          </figcaption>
        </figure>
      </section>

      {/* Skills & Knowledges Catalog (Monospace Tags, No Percentage Bars) */}
      <section aria-labelledby="judul-katalog-skill" className="space-y-4">
        <div className="pb-3 border-b-[1.5px] border-[#1A1917] flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="font-mono text-xs font-semibold text-[#355E4B]">
              INDEKS KOMPETENSI · SKILLS &amp; KNOWLEDGES
            </p>
            <h2
              id="judul-katalog-skill"
              className="font-serif text-2xl sm:text-3xl font-semibold text-[#1A1917] mt-0.5"
            >
              Katalog Perangkat &amp;{" "}
              <em className="italic font-medium text-[#2A4E6C]">Keahlian</em>
            </h2>
          </div>
          <span className="font-mono text-xs text-[#57534A]">
            3 Kelompok Kompetensi
          </span>
        </div>

        <div className="border-[1.5px] border-[#1A1917] bg-[#FAF6EE] shadow-[3.5px_3.5px_0px_#1A1917] grid grid-cols-1 md:grid-cols-3 divide-y-[1.5px] md:divide-y-0 md:divide-x-[1.5px] divide-[#1A1917]">
          {SKILL_CATALOG.map((group) => (
            <div key={group.code} className="flex flex-col">
              <div
                className={`h-1.5 w-full ${
                  SKILL_BAR[group.accentKey] || SKILL_BAR.cobalt
                } border-b border-[#1A1917]`}
                aria-hidden="true"
              />
              <div className="p-5 space-y-4 flex-1">
                <div className="flex items-center justify-between pb-2 border-b border-[#1A1917]/20 font-mono text-[11px] text-[#57534A]">
                  <span className="font-semibold text-[#1A1917]">
                    {group.index} / {group.code}
                  </span>
                  <span>{group.skills.length} entri</span>
                </div>
                <h3 className="font-serif text-xl font-semibold text-[#1A1917]">
                  {group.title}
                </h3>
                <ul aria-label={group.title} className="flex flex-wrap gap-1.5">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="px-2.5 py-1 bg-[#ECE5D6] border border-[#1A1917] font-mono text-[11px] font-medium text-[#1A1917]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Direct Correspondence & Social Channels */}
      <section
        aria-labelledby="judul-formulir-kontak"
        className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start"
      >
        <div className="lg:col-span-5 archive-card p-5 space-y-4">
          <p className="font-mono text-xs font-semibold text-[#B34222] pb-2 border-b border-[#1A1917]/25">
            SALURAN TAUTAN RESMI
          </p>
          <ul className="space-y-2.5">
            <li>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-mechanical btn-paper w-full justify-start"
              >
                <GithubMark className="w-4 h-4 shrink-0" />
                <span className="truncate">github.com/ferdyleoza</span>
              </a>
            </li>
            <li>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-mechanical btn-paper w-full justify-start"
              >
                <LinkedinMark className="w-4 h-4 shrink-0" />
                <span className="truncate">LinkedIn · Muhammad Ferdy Leoza</span>
              </a>
            </li>
            <li>
              <a
                href={PROFILE.website}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-mechanical btn-paper w-full justify-start"
              >
                <GlobeMark className="w-4 h-4 shrink-0" />
                <span className="truncate">portofolio-m-ferdy-leoza-njbn.vercel.app</span>
              </a>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="archive-card p-5 sm:p-6 space-y-4"
          >
            <div className="pb-3 border-b border-[#1A1917]/25 flex items-center justify-between gap-2">
              <h2
                id="judul-formulir-kontak"
                className="font-mono text-xs font-semibold uppercase text-[#1A1917]"
              >
                Formulir Pesan Langsung
              </h2>
              <span className="font-mono text-[11px] text-[#57534A]">
                WEB3FORMS · KOR-04
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="profil-nama"
                  className="block font-mono text-xs font-medium text-[#1A1917]"
                >
                  Nama Lengkap
                </label>
                <input
                  id="profil-nama"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Nama lengkap Anda"
                  className="archival-input"
                  required
                  disabled={isSubmitting}
                  autoComplete="name"
                  suppressHydrationWarning
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="profil-email"
                  className="block font-mono text-xs font-medium text-[#1A1917]"
                >
                  Alamat Email
                </label>
                <input
                  id="profil-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="nama@domain.com"
                  className="archival-input"
                  required
                  disabled={isSubmitting}
                  autoComplete="email"
                  suppressHydrationWarning
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="profil-pesan"
                className="block font-mono text-xs font-medium text-[#1A1917]"
              >
                Isi Pesan
              </label>
              <textarea
                id="profil-pesan"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tuliskan kebutuhan proyek, magang, atau topik diskusi Anda..."
                rows={4}
                className="archival-input resize-y min-h-[115px]"
                required
                disabled={isSubmitting}
                suppressHydrationWarning
              />
            </div>

            {validationError && (
              <div
                role="alert"
                className="p-3 border-[1.5px] border-[#B34222] bg-[#FAF6EE] font-mono text-xs text-[#B34222]"
              >
                {validationError}
              </div>
            )}

            {isSubmitting && (
              <div
                role="status"
                className="p-3 border-[1.5px] border-[#2A4E6C] bg-[#ECE5D6] font-mono text-xs text-[#2A4E6C]"
              >
                Mengirim pesan ke kotak masuk korespondensi...
              </div>
            )}

            {submitStatus === "success" && (
              <div
                role="status"
                className="p-3 border-[1.5px] border-[#355E4B] bg-[#FAF6EE] font-mono text-xs text-[#355E4B]"
              >
                Pesan berhasil terkirim. Terima kasih telah menghubungi saya.
              </div>
            )}

            {submitStatus === "error" && (
              <div
                role="alert"
                className="p-3 border-[1.5px] border-[#B34222] bg-[#FAF6EE] font-mono text-xs text-[#B34222]"
              >
                Pengiriman gagal diproses. Silakan coba lagi atau salin email{" "}
                {PROFILE.email} untuk menghubungi langsung.
              </div>
            )}

            <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-[11px] text-[#57534A]">
                Terhubung langsung ke Web3Forms.
              </p>
              <button
                type="submit"
                disabled={isSubmitting}
                suppressHydrationWarning
                className="btn-mechanical btn-rust w-full sm:w-auto"
              >
                <span>{isSubmitting ? "Mengirim..." : "Kirim Pesan"}</span>
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}

