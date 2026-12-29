import React from "react";
import { CERTIFICATES } from "@/data/portfolio";
import CertificateCard from "./CertificateCard";

export default function Certificates() {
  return (
    <section
      id="sertifikat"
      aria-labelledby="judul-sertifikat"
      className="px-5 sm:px-8 lg:px-10 py-12 sm:py-16 border-b-[1.5px] border-[#1A1917]"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-6 border-b-[1.5px] border-[#1A1917]">
        <div className="space-y-2">
          <p className="font-mono text-xs font-medium text-[#355E4B]">
            LAMPIRAN / KREDENSIAL
          </p>
          <h2
            id="judul-sertifikat"
            className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#1A1917]"
          >
            Sertifikasi Profesional
          </h2>
        </div>

        <p className="font-sans text-sm text-[#57534A] max-w-md leading-relaxed">
          Daftar sertifikat dan pelatihan terverifikasi yang mendukung keahlian
          teknis saya.
        </p>
      </div>

      <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {CERTIFICATES.map((cert) => (
          <CertificateCard
            key={cert.title}
            title={cert.title}
            issuer={cert.issuer}
            image={cert.image}
            width={cert.width}
            height={cert.height}
          />
        ))}
      </div>
    </section>
  );
}
