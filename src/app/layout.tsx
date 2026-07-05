import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AdSenseScript } from "@/components/ads/AdSenseScript";
import { CookieConsent } from "@/components/layout/CookieConsent";
import { PanicModeProvider } from "@/contexts/PanicModeContext";
import { SITE_NAME, SITE_URL } from "@/lib/constants/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const adsenseVerification =
  process.env.NEXT_PUBLIC_ADSENSE_VERIFICATION ?? "ca-pub-8034789317420990";

export const metadata: Metadata = {
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "A productivity suite for corporate survivors — office dilemmas, corporate email tone translator, mini-games, and workplace survival guides.",
  metadataBase: new URL(SITE_URL),
  openGraph: {
    title: SITE_NAME,
    description:
      "Workplace dilemmas, email tone translation, and incognito mini-games for corporate workers.",
    url: SITE_URL,
    siteName: SITE_NAME,
    type: "website",
  },
  ...(adsenseVerification
    ? {
        other: {
          "google-adsense-account": adsenseVerification,
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AdSenseScript />
        <PanicModeProvider>{children}</PanicModeProvider>
        <CookieConsent />
      </body>
    </html>
  );
}
