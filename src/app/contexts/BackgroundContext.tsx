import React, { createContext, useContext, useState } from "react";

export interface BackgroundState {
  url: string | null;
}

export interface TransactionDetailData {
  id: number | string;
  name: string;
  amount: string;
  type: "credit" | "debit";
  category: string;
  date: string;
  initials: string;
  color: string;
  reference?: string;
}

interface BackgroundContextValue {
  background: BackgroundState;
  setBackground: (bg: BackgroundState) => void;
  showPicker: boolean;
  setShowPicker: (v: boolean) => void;
  selectedTx: TransactionDetailData | null;
  setSelectedTx: (tx: TransactionDetailData | null) => void;
}

const BackgroundContext = createContext<BackgroundContextValue>({
  background: { url: null },
  setBackground: () => {},
  showPicker: false,
  setShowPicker: () => {},
  selectedTx: null,
  setSelectedTx: () => {},
});

export function BackgroundProvider({ children }: { children: React.ReactNode }) {
  const [background, setBackgroundState] = useState<BackgroundState>(() => {
    try {
      const saved = localStorage.getItem("moore_bg_url");
      return { url: saved || null };
    } catch {
      return { url: null };
    }
  });
  const [showPicker, setShowPicker] = useState(false);
  const [selectedTx, setSelectedTx] = useState<TransactionDetailData | null>(null);

  const setBackground = (bg: BackgroundState) => {
    setBackgroundState(bg);
    try {
      if (bg.url) localStorage.setItem("moore_bg_url", bg.url);
      else localStorage.removeItem("moore_bg_url");
    } catch {}
  };

  return (
    <BackgroundContext.Provider value={{ background, setBackground, showPicker, setShowPicker, selectedTx, setSelectedTx }}>
      {children}
    </BackgroundContext.Provider>
  );
}

export function useBackground() {
  return useContext(BackgroundContext);
}