export const ADSENSE_PUBLISHER_ID = "ca-pub-8034789317420990";

export const ADSENSE_CLIENT_ID =
  process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID ??
  process.env.ADSENSE_PUBLISHER_ID ??
  ADSENSE_PUBLISHER_ID;

export const AD_SLOTS = {
  leaderboard: process.env.NEXT_PUBLIC_ADSENSE_SLOT_LEADERBOARD ?? "",
  sidebar: process.env.NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR ?? "",
  content: process.env.NEXT_PUBLIC_ADSENSE_SLOT_CONTENT ?? "",
} as const;

export type AdSlotKey = keyof typeof AD_SLOTS;

export const ADS_ENABLED = Boolean(ADSENSE_CLIENT_ID);

export function getPublisherId(): string {
  const raw = ADSENSE_CLIENT_ID.trim();
  if (!raw) return "";

  return raw.replace(/^ca-pub-/i, "");
}

export function getAdsTxtContent(): string | null {
  const publisherId = getPublisherId();
  if (!publisherId) return null;

  return `google.com, pub-${publisherId}, DIRECT, f08c47fec0942fa0\n`;
}
