import {
  Archivo_Black,
  Newsreader,
  IBM_Plex_Sans,
  IBM_Plex_Mono,
} from "next/font/google";
import "./globals.css";

const archivoBlack = Archivo_Black({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-archivo-black",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata = {
  title: "Muhammad Ferdy Leoza | Internet Archive & Technical Portfolio",
  description:
    "Portofolio Muhammad Ferdy Leoza: Frontend & Fullstack Developer, UI/UX Designer, dan System Analyst. Mahasiswa D4 Teknik Informatika ULBI.",
  authors: [{ name: "Muhammad Ferdy Leoza" }],
  keywords: [
    "Muhammad Ferdy Leoza",
    "Frontend Developer",
    "Fullstack Developer",
    "UI/UX Designer",
    "System Analyst",
    "Next.js",
    "Flutter",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${archivoBlack.variable} ${newsreader.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable} h-full antialiased scroll-smooth`}
    >
      <body
        suppressHydrationWarning
        className="bg-[#F4EFE4] min-h-screen flex flex-col font-sans text-[#1A1917] selection:bg-[#C44D2B] selection:text-[#FAF6EE]"
      >
        {children}
      </body>
    </html>
  );
}
