"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { FakeSpreadsheet } from "@/components/features/incognito-arcade/FakeSpreadsheet";

interface PanicModeContextValue {
  isPanicMode: boolean;
  activatePanicMode: () => void;
  deactivatePanicMode: () => void;
  togglePanicMode: () => void;
}

const PanicModeContext = createContext<PanicModeContextValue | null>(null);

const DOUBLE_SPACE_THRESHOLD_MS = 400;

export function PanicModeProvider({ children }: { children: ReactNode }) {
  const [isPanicMode, setIsPanicMode] = useState(false);
  const lastSpacePressRef = useRef(0);

  const activatePanicMode = useCallback(() => setIsPanicMode(true), []);
  const deactivatePanicMode = useCallback(() => setIsPanicMode(false), []);
  const togglePanicMode = useCallback(
    () => setIsPanicMode((prev) => !prev),
    [],
  );

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.code !== "Space" || event.repeat) return;

      const target = event.target as HTMLElement;
      const isTyping =
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable;

      if (isTyping) return;

      const now = Date.now();
      if (now - lastSpacePressRef.current < DOUBLE_SPACE_THRESHOLD_MS) {
        event.preventDefault();
        setIsPanicMode(true);
        lastSpacePressRef.current = 0;
        return;
      }

      lastSpacePressRef.current = now;
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <PanicModeContext.Provider
      value={{
        isPanicMode,
        activatePanicMode,
        deactivatePanicMode,
        togglePanicMode,
      }}
    >
      {children}
      {isPanicMode && <FakeSpreadsheet onClose={deactivatePanicMode} />}
    </PanicModeContext.Provider>
  );
}

export function usePanicMode() {
  const context = useContext(PanicModeContext);
  if (!context) {
    throw new Error("usePanicMode must be used within PanicModeProvider");
  }
  return context;
}
