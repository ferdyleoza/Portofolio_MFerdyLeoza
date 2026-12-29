"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { CheckMark, CloseMark } from "./Icons";

const ToastContext = createContext({
  showToast: () => {},
});

export function useToast() {
  return useContext(ToastContext);
}

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);
  const timerRef = useRef(null);

  const dismissToast = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setToast(null);
  }, []);

  const showToast = useCallback((message, detail = "") => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    setToast({ message, detail, id: Date.now() });
    timerRef.current = setTimeout(() => {
      setToast(null);
      timerRef.current = null;
    }, 3600);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="no-print fixed bottom-5 right-5 z-50 max-w-sm w-[calc(100vw-2.5rem)] sm:w-auto pointer-events-none"
      >
        {toast && (
          <div
            role="status"
            className="pointer-events-auto bg-[#FAF6EE] border-[1.5px] border-[#1A1917] shadow-[4px_4px_0px_#1A1917] px-4 py-3 flex items-start gap-3"
          >
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center bg-[#355E4B] text-[#FAF6EE] border border-[#1A1917]">
              <CheckMark className="w-3.5 h-3.5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-mono text-xs font-semibold uppercase tracking-wide text-[#1A1917]">
                {toast.message}
              </p>
              {toast.detail && (
                <p className="mt-0.5 font-sans text-xs text-[#57534A] break-words">
                  {toast.detail}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={dismissToast}
              aria-label="Tutup notifikasi"
              className="min-h-[32px] min-w-[32px] -mr-1 -mt-1 inline-flex items-center justify-center text-[#57534A] hover:text-[#1A1917] hover:bg-[#ECE5D6] transition-colors"
            >
              <CloseMark className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </ToastContext.Provider>
  );
}

