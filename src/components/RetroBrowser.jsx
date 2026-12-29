"use client";

import React, { useCallback, useRef, useState } from "react";
import {
  BOOKMARKS,
  DEFAULT_TABS,
  PROFILE,
  resolveOmniboxInput,
  resolveTabMeta,
} from "@/data/portfolio";
import { useToast } from "./ToastProvider";
import HomeTab from "./HomeTab";
import ProjectsTab from "./ProjectsTab";
import ProjectDetailTab from "./ProjectDetailTab";
import ExperienceTab from "./ExperienceTab";
import ProfileContactTab from "./ProfileContactTab";
import NewTabDirectory from "./NewTabDirectory";
import {
  ArrowLeftMark,
  ArrowRightMark,
  ArrowUpMark,
  CloseMark,
  CopyMark,
  HomeMark,
  PlusMark,
  PrintMark,
  ReloadMark,
} from "./Icons";

export default function RetroBrowser() {
  const { showToast } = useToast();
  const [tabs, setTabs] = useState(DEFAULT_TABS);
  const [activeTabId, setActiveTabId] = useState("home");
  const [history, setHistory] = useState(["home"]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [omniboxValue, setOmniboxValue] = useState("ferdy://home");
  const [isReloading, setIsReloading] = useState(false);
  const viewportTopRef = useRef(null);

  const scrollViewportTop = useCallback(() => {
    viewportTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const navigateToTab = useCallback(
    (tabId, { pushHistory = true } = {}) => {
      const meta = resolveTabMeta(tabId);
      setTabs((prev) => {
        if (prev.some((t) => t.id === meta.id)) return prev;
        return [...prev, meta];
      });
      setActiveTabId(meta.id);
      setOmniboxValue(meta.url);

      if (pushHistory) {
        setHistory((prev) => {
          const truncated = prev.slice(0, historyIndex + 1);
          if (truncated[truncated.length - 1] === meta.id) {
            return truncated;
          }
          const next = [...truncated, meta.id];
          setHistoryIndex(next.length - 1);
          return next;
        });
      }

      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    [historyIndex]
  );

  const handleCloseTab = (tabIdToClose, event) => {
    event.stopPropagation();
    const target = tabs.find((t) => t.id === tabIdToClose);
    if (!target || target.pinned) return;

    const remaining = tabs.filter((t) => t.id !== tabIdToClose);
    setTabs(remaining);

    if (activeTabId === tabIdToClose) {
      const closedIdx = tabs.findIndex((t) => t.id === tabIdToClose);
      const fallback = remaining[Math.max(0, closedIdx - 1)] || remaining[0];
      if (fallback) {
        navigateToTab(fallback.id);
      }
    }
  };

  const handleBack = () => {
    if (historyIndex <= 0) return;
    const nextIndex = historyIndex - 1;
    const targetId = history[nextIndex];
    setHistoryIndex(nextIndex);
    navigateToTab(targetId, { pushHistory: false });
  };

  const handleForward = () => {
    if (historyIndex >= history.length - 1) return;
    const nextIndex = historyIndex + 1;
    const targetId = history[nextIndex];
    setHistoryIndex(nextIndex);
    navigateToTab(targetId, { pushHistory: false });
  };

  const handleReload = () => {
    setIsReloading(true);
    scrollViewportTop();
    setTimeout(() => {
      setIsReloading(false);
    }, 240);
  };

  const handleOmniboxSubmit = (event) => {
    event.preventDefault();
    const match = resolveOmniboxInput(omniboxValue);
    if (match) {
      navigateToTab(match.tabId);
    } else {
      showToast(
        "Alamat tidak ditemukan",
        "Coba ketik: flutter, nextjs, smki, ucp, cv, atau ferdy://karya."
      );
      const currentMeta = resolveTabMeta(activeTabId);
      setOmniboxValue(currentMeta.url);
    }
  };

  const handleRunKeyword = (keyword) => {
    setOmniboxValue(keyword);
    const match = resolveOmniboxInput(keyword);
    if (match) {
      navigateToTab(match.tabId);
    }
  };

  const handleCopyEmail = useCallback(async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(PROFILE.email);
        showToast("Email disalin", `${PROFILE.email} siap ditempel.`);
        return;
      }
      throw new Error("Clipboard API unavailable");
    } catch {
      try {
        const temp = document.createElement("textarea");
        temp.value = PROFILE.email;
        temp.setAttribute("readonly", "");
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(temp);
        if (ok) {
          showToast("Email disalin", `${PROFILE.email} siap ditempel.`);
          return;
        }
      } catch {}
      showToast("Salin manual", `Alamat email: ${PROFILE.email}`);
    }
  }, [showToast]);

  const handlePrintCv = useCallback(() => {
    window.print();
  }, []);

  const canGoBack = historyIndex > 0;
  const canGoForward = historyIndex < history.length - 1;
  const activeMeta = resolveTabMeta(activeTabId);

  return (
    <div
      ref={viewportTopRef}
      className="no-print w-full min-h-screen flex flex-col"
    >
      <div className="retro-browser-window w-full min-h-screen flex flex-col">
        {/* Skip link for keyboard accessibility (R-32) */}
        <a
          href="#konten-utama"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 btn-mechanical btn-ink"
        >
          Langsung ke konten utama
        </a>

        {/* 1. STICKY BROWSER CHROME ATAS (Tab Bar + Omnibox + Bookmarks Bar) */}
        <header className="sticky top-0 z-40 bg-[#191816] border-b-2 border-[#1A1917]">
          {/* Top 3-color archival strip */}
          <div
            className="grid grid-cols-3 h-[4px] w-full bg-[#191816]"
            aria-hidden="true"
          >
            <div className="bg-[#2A4E6C]" />
            <div className="bg-[#C44D2B]" />
            <div className="bg-[#355E4B]" />
          </div>
          <div className="px-3 sm:px-5 pt-2 flex items-end gap-2">
            {/* Retro mechanical window markers (non-interactive frame detail) */}
            <div
              className="hidden sm:flex items-center gap-1.5 pb-2.5 pr-2 border-r border-[#FAF6EE]/15"
              aria-hidden="true"
            >
              <span className="h-3 w-3 bg-[#C44D2B] border border-[#1A1917]" />
              <span className="h-3 w-3 bg-[#B38534] border border-[#1A1917]" />
              <span className="h-3 w-3 bg-[#355E4B] border border-[#1A1917]" />
            </div>

            {/* Interactive Tab Strip */}
            <div
              role="tablist"
              aria-label="Tab Browser Portofolio"
              className="flex-1 flex items-end gap-1 overflow-x-auto overflow-y-hidden no-scrollbar"
            >
              {tabs.map((tab) => {
                const isActive = tab.id === activeTabId;
                return (
                  <div
                    key={tab.id}
                    className={`shrink-0 flex items-center border-t-[1.5px] border-x-[1.5px] border-[#1A1917] transition-colors ${
                      isActive
                        ? "bg-[#ECE5D6] text-[#1A1917] relative z-10 -mb-[2px] pb-[2px]"
                        : "bg-[#2F2C28] text-[#E8E1D3] hover:bg-[#3A3631]"
                    }`}
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => navigateToTab(tab.id)}
                      suppressHydrationWarning
                      className="min-h-[38px] sm:min-h-[36px] px-3 py-1.5 font-mono text-xs font-medium flex items-center gap-1.5 whitespace-nowrap"
                    >
                      {tab.pinned && (
                        <span
                          className="text-[10px] px-1 bg-[#C44D2B] text-[#FFFFFF] font-semibold"
                          aria-hidden="true"
                        >
                          PIN
                        </span>
                      )}
                      <span>{tab.title}</span>
                    </button>

                    {!tab.pinned && (
                      <button
                        type="button"
                        onClick={(event) => handleCloseTab(tab.id, event)}
                        aria-label={`Tutup tab ${tab.title}`}
                        suppressHydrationWarning
                        className={`min-h-[36px] min-w-[30px] pr-1.5 inline-flex items-center justify-center transition-colors ${
                          isActive
                            ? "text-[#57534A] hover:text-[#B34222]"
                            : "text-[#E8E1D3]/80 hover:text-[#FFFFFF]"
                        }`}
                      >
                        <CloseMark className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                );
              })}

              {/* New Tab (+) Button */}
              <button
                type="button"
                onClick={() => navigateToTab("newtab")}
                aria-label="Buka direktori tab baru"
                title="Buka Direktori Tab Baru"
                suppressHydrationWarning
                className="shrink-0 min-h-[36px] min-w-[36px] mb-0.5 inline-flex items-center justify-center bg-[#23211E] text-[#FAF6EE] border border-[#FAF6EE]/20 hover:bg-[#C44D2B] hover:border-[#1A1917] transition-colors"
              >
                <PlusMark className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* 2. NAVIGATION & ADDRESS BAR (OMNIBOX) */}
          <div className="bg-[#ECE5D6] border-t-[1.5px] border-[#1A1917] px-3 sm:px-5 py-2 flex flex-wrap items-center gap-2">
            {/* History & Home Controls */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleBack}
                disabled={!canGoBack}
                aria-label="Halaman sebelumnya"
                title="Kembali"
                suppressHydrationWarning
                className="chrome-btn"
              >
                <ArrowLeftMark className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={handleForward}
                disabled={!canGoForward}
                aria-label="Halaman berikutnya"
                title="Maju"
                suppressHydrationWarning
                className="chrome-btn"
              >
                <ArrowRightMark className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={handleReload}
                aria-label="Muat ulang halaman"
                title="Muat Ulang"
                suppressHydrationWarning
                className="chrome-btn"
              >
                <ReloadMark className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => navigateToTab("home")}
                aria-label="Kembali ke Beranda"
                title="Beranda"
                suppressHydrationWarning
                className="chrome-btn"
              >
                <HomeMark className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Interactive Retro Omnibox */}
            <form
              onSubmit={handleOmniboxSubmit}
              className="flex-1 min-w-[200px] flex items-center bg-[#FAF6EE] border-[1.5px] border-[#1A1917] shadow-[inset_1px_1px_0px_rgba(26,25,23,0.08)]"
            >
              <label htmlFor="retro-omnibox" className="sr-only">
                Address Bar: ketik alamat ferdy:// atau kata kunci seperti flutter, spbe, nextjs
              </label>
              <span className="hidden sm:inline-flex items-center px-2.5 py-1 bg-[#23211E] text-[#FAF6EE] font-mono text-[10px] font-semibold tracking-wider border-r border-[#1A1917] self-stretch">
                ARSIP
              </span>
              <input
                id="retro-omnibox"
                type="text"
                value={omniboxValue}
                onChange={(event) => setOmniboxValue(event.target.value)}
                onFocus={(event) => event.target.select()}
                aria-label="Address bar portofolio"
                suppressHydrationWarning
                className="w-full min-h-[36px] sm:min-h-[36px] px-2.5 py-1 bg-transparent font-mono text-xs text-[#1A1917] focus:outline-none"
              />
              <button
                type="submit"
                suppressHydrationWarning
                className="min-h-[36px] px-3 border-l border-[#1A1917]/30 font-mono text-[11px] font-semibold text-[#1A1917] hover:bg-[#1A1917] hover:text-[#FAF6EE] transition-colors"
              >
                Buka
              </button>
            </form>

            {/* Quick Action Buttons: Salin Email & Cetak CV */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleCopyEmail}
                suppressHydrationWarning
                className="chrome-btn px-2.5"
              >
                <CopyMark className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Salin Email</span>
              </button>
              <button
                type="button"
                onClick={handlePrintCv}
                suppressHydrationWarning
                className="chrome-btn px-2.5 bg-[#1A1917] text-[#FAF6EE] hover:bg-[#2A4E6C] hover:text-[#FAF6EE]"
              >
                <PrintMark className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Cetak CV</span>
              </button>
            </div>
          </div>

          {/* 3. BOOKMARKS BAR */}
          <nav
            aria-label="Bookmarks Bar"
            className="bg-[#E4DCCB] border-t border-[#1A1917]/40 px-3 sm:px-5 py-1.5 flex items-center gap-2 sm:gap-2.5 w-full"
          >
            <span className="shrink-0 font-mono text-[10px] font-semibold uppercase text-[#57534A] pr-2 border-r border-[#1A1917]/30 select-none">
              Bookmarks
            </span>
            <div className="flex-1 min-w-0 flex items-center gap-1.5 lg:gap-2 overflow-x-auto lg:overflow-x-visible no-scrollbar">
              {BOOKMARKS.map((bm) => {
                const isCurrent = activeTabId === bm.tabId;
                return (
                  <button
                    key={bm.tabId}
                    type="button"
                    onClick={() => navigateToTab(bm.tabId)}
                    aria-current={isCurrent ? "page" : undefined}
                    suppressHydrationWarning
                    className={`shrink-0 lg:shrink lg:flex-1 inline-flex items-center justify-center text-center min-h-[34px] px-2.5 py-1 font-mono text-[11px] border transition-colors whitespace-nowrap ${
                      isCurrent
                        ? "bg-[#1A1917] text-[#FAF6EE] border-[#1A1917]"
                        : "bg-[#FAF6EE] text-[#1A1917] border-[#1A1917]/50 hover:border-[#1A1917] hover:bg-[#FFFFFF]"
                    }`}
                  >
                    {bm.label}
                  </button>
                );
              })}
            </div>
          </nav>
        </header>

        {/* 4. MAIN VIEWPORT CONTENT */}
        <main
          id="konten-utama"
          className={`viewport-paper flex-1 transition-opacity duration-150 ${
            isReloading ? "opacity-50" : "opacity-100"
          }`}
        >
          {activeTabId === "home" && (
            <HomeTab onOpenTab={navigateToTab} onCopyEmail={handleCopyEmail} />
          )}

          {activeTabId === "karya" && (
            <ProjectsTab onOpenTab={navigateToTab} />
          )}

          {activeTabId === "pengalaman" && (
            <ExperienceTab onOpenTab={navigateToTab} />
          )}

          {activeTabId === "profil" && (
            <ProfileContactTab
              onCopyEmail={handleCopyEmail}
              onPrintCv={handlePrintCv}
            />
          )}

          {activeTabId === "newtab" && (
            <NewTabDirectory
              onOpenTab={navigateToTab}
              onRunKeyword={handleRunKeyword}
            />
          )}

          {activeTabId.startsWith("project:") && (
            <ProjectDetailTab
              projectId={activeTabId.replace("project:", "")}
              onOpenTab={navigateToTab}
            />
          )}
        </main>

        {/* 5. RETRO STATUS BAR FOOTER */}
        <footer className="bg-[#23211E] border-t-2 border-[#1A1917] px-3.5 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] text-[#E8E1D3]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-semibold text-[#FAF6EE]">
              {isReloading ? "MEMUAT ULANG..." : activeMeta.url}
            </span>
            <span className="text-[#E8E1D3]/70">
              {tabs.length} tab terbuka · © 2026 {PROFILE.fullName}
            </span>
          </div>

          <button
            type="button"
            onClick={scrollViewportTop}
            aria-label="Kembali ke atas jendela"
            suppressHydrationWarning
            className="min-h-[36px] px-2.5 inline-flex items-center gap-1.5 bg-[#2F2C28] text-[#FAF6EE] border border-[#FAF6EE]/25 hover:bg-[#C44D2B] hover:border-[#1A1917] transition-colors"
          >
            <ArrowUpMark className="w-3.5 h-3.5" />
            <span>Atas</span>
          </button>
        </footer>
      </div>
    </div>
  );
}

