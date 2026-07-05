export type NavItemId = "dilemmas" | "translator" | "arcade";

export interface NavItem {
  id: NavItemId;
  label: string;
  description: string;
  icon: string;
}

export interface DilemmaOption {
  id: string;
  label: string;
  votes: number;
}

export interface Dilemma {
  id: string;
  title: string;
  optionA: DilemmaOption;
  optionB: DilemmaOption;
}

export interface ToneTranslationRequest {
  rawText: string;
}

export interface ToneTranslationResponse {
  corporateText: string;
  tone: "passive-aggressive" | "diplomatic" | "executive";
}
