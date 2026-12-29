import React from "react";

export default function CertificateCard({ title, issuer, image, width, height }) {
  return (
    <article className="archive-card p-4 flex flex-col justify-between gap-4 h-full">
      <div className="space-y-3">
        <div className="w-full aspect-[16/10] border border-[#1A1917] bg-[#ECE5D6] flex items-center justify-center overflow-hidden">
          {image ? (
            <img
              src={image}
              alt={title}
              width={width || 1538}
              height={height || 723}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="font-mono text-[11px] uppercase text-[#57534A] px-3 text-center">
              Dokumen Terverifikasi
            </span>
          )}
        </div>

        <div className="space-y-1">
          <h3 className="font-serif text-lg font-semibold text-[#1A1917] leading-snug">
            {title}
          </h3>
          <p className="font-mono text-xs text-[#57534A]">Penerbit: {issuer}</p>
        </div>
      </div>

      <div className="pt-2.5 border-t border-[#1A1917]/25 font-mono text-[11px] text-[#355E4B]">
        Kredensial Resmi
      </div>
    </article>
  );
}
