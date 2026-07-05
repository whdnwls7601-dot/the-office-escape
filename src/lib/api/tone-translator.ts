import type {
  ToneTranslationRequest,
  ToneTranslationResponse,
} from "@/lib/types";

const CORPORATE_OPENERS = [
  "Thank you for bringing this to my attention.",
  "I appreciate you sharing your perspective on this matter.",
  "Per our earlier discussion, I wanted to follow up constructively.",
  "I hope this message finds you well.",
];

const CORPORATE_CLOSERS = [
  "Please let me know if you have any questions or concerns.",
  "Happy to circle back and align on next steps at your earliest convenience.",
  "Looking forward to your thoughts on how we can move this forward collaboratively.",
  "Thank you for your continued partnership on this initiative.",
];

const CORPORATE_PHRASES: Record<string, string> = {
  angry: "I have some concerns I'd like to address professionally",
  stupid: "this approach may not fully align with our objectives",
  idiot: "there may be a gap in our shared understanding",
  deadline: "the proposed timeline presents certain constraints",
  unfair: "the current distribution of responsibilities warrants review",
  waste: "this may not represent the most efficient use of resources",
  hate: "I have reservations about the current direction",
  never: "this would require a significant shift from established practice",
  always: "we've consistently observed this pattern",
  boss: "leadership",
  meeting: "a brief sync to ensure alignment",
  asap: "at your earliest convenience",
  wrong: "may benefit from additional calibration",
  fix: "implement a remediation plan",
  broken: "experiencing some operational friction",
};

function softenText(text: string): string {
  let softened = text;

  for (const [raw, corporate] of Object.entries(CORPORATE_PHRASES)) {
    const regex = new RegExp(`\\b${raw}\\b`, "gi");
    softened = softened.replace(regex, corporate);
  }

  return softened
    .replace(/!+/g, ".")
    .replace(/\?+/g, ".")
    .replace(/\s+/g, " ")
    .trim();
}

function capitalizeFirst(text: string): string {
  if (!text) return text;
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/**
 * Mock API — swap with Supabase Edge Function or OpenAI later.
 */
export async function translateToCorporateTone(
  request: ToneTranslationRequest,
): Promise<ToneTranslationResponse> {
  await new Promise((resolve) => setTimeout(resolve, 800));

  const { rawText } = request;

  if (!rawText.trim()) {
    return {
      corporateText:
        "Thank you for your message. I wanted to take a moment to ensure we're aligned on expectations and next steps.",
      tone: "diplomatic",
    };
  }

  const opener =
    CORPORATE_OPENERS[Math.floor(Math.random() * CORPORATE_OPENERS.length)];
  const closer =
    CORPORATE_CLOSERS[Math.floor(Math.random() * CORPORATE_CLOSERS.length)];
  const body = capitalizeFirst(softenText(rawText));

  const corporateText = `${opener}\n\nRegarding the matter at hand: ${body}. I believe a constructive dialogue would help us identify a path forward that works for all stakeholders.\n\n${closer}`;

  return {
    corporateText,
    tone: "passive-aggressive",
  };
}
