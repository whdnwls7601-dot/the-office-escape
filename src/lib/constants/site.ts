export const SITE_NAME = "The Office Escape";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://the-office-escape.vercel.app";
export const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "contact@theofficeescape.com";

export const LEGAL_LINKS = [
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
] as const;
