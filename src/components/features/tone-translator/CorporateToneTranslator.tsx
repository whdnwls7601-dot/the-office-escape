"use client";

import { useState } from "react";
import { translateToCorporateTone } from "@/lib/api/tone-translator";
import { Card, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export function CorporateToneTranslator() {
  const [rawText, setRawText] = useState("");
  const [corporateText, setCorporateText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  async function handleTranslate() {
    setIsLoading(true);
    setCopied(false);

    try {
      const result = await translateToCorporateTone({ rawText });
      setCorporateText(result.corporateText);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleCopy() {
    if (!corporateText) return;
    await navigator.clipboard.writeText(corporateText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="space-y-6">
      <CardHeader
        title="Corporate Tone Translator"
        description="Type what you actually want to say. We'll make it boardroom-ready."
      />

      <Card>
        <label htmlFor="raw-thoughts" className="mb-2 block text-sm font-medium text-foreground">
          Your raw thoughts
        </label>
        <textarea
          id="raw-thoughts"
          value={rawText}
          onChange={(e) => setRawText(e.target.value)}
          placeholder="This deadline is insane and whoever scheduled this meeting is an idiot..."
          rows={5}
          className="w-full resize-y rounded-lg border border-border bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted/60 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
        />

        <div className="mt-4 flex flex-wrap gap-3">
          <Button onClick={handleTranslate} isLoading={isLoading}>
            Translate
          </Button>
          <Button
            variant="ghost"
            onClick={() => {
              setRawText("");
              setCorporateText("");
            }}
          >
            Clear
          </Button>
        </div>
      </Card>

      {corporateText && (
        <Card className="border-accent/20 bg-accent/5">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-medium text-foreground">
              Corporate output
            </span>
            <Button variant="secondary" onClick={handleCopy} className="text-xs">
              {copied ? "Copied!" : "Copy to clipboard"}
            </Button>
          </div>
          <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground/90">
            {corporateText}
          </p>
          <p className="mt-4 text-xs text-muted">
            Mock API — connect Supabase + LLM for production translations
          </p>
        </Card>
      )}
    </div>
  );
}
