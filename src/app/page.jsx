import React from "react";
import { ToastProvider } from "@/components/ToastProvider";
import RetroBrowser from "@/components/RetroBrowser";
import PrintCvSheet from "@/components/PrintCvSheet";

export default function Home() {
  return (
    <ToastProvider>
      <RetroBrowser />
      <PrintCvSheet />
    </ToastProvider>
  );
}
