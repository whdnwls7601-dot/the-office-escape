"use client";

import { usePanicMode } from "@/contexts/PanicModeContext";
import { Button } from "@/components/ui/Button";

export function PanicButton() {
  const { activatePanicMode } = usePanicMode();

  return (
    <Button
      variant="danger"
      onClick={activatePanicMode}
      className="fixed bottom-6 right-6 z-40 shadow-lg"
      title="Boss key — or press Space twice"
      aria-label="Activate boss key disguise"
    >
      <span aria-hidden="true">📊</span>
      Panic
    </Button>
  );
}
