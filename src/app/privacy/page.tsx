import type { Metadata } from "next";
import { StaticPageLayout } from "@/components/layout/StaticPageLayout";
import { CONTACT_EMAIL, SITE_NAME, SITE_URL } from "@/lib/constants/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_NAME}.`,
};

export default function PrivacyPage() {
  return (
    <StaticPageLayout title="Privacy Policy">
      <p>
        This Privacy Policy describes how <strong>{SITE_NAME}</strong> (
        {SITE_URL}) collects, uses, and protects your information when you use
        our website.
      </p>

      <h2 className="text-lg font-semibold text-foreground">
        Information We Collect
      </h2>
      <p>We may collect the following types of information:</p>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong>Usage data</strong> — pages visited, browser type, device
          type, and general interaction with the site.
        </li>
        <li>
          <strong>Local storage data</strong> — game high scores, dilemma vote
          preferences, and cookie consent choices stored in your browser.
        </li>
        <li>
          <strong>Contact information</strong> — only if you voluntarily email
          us at {CONTACT_EMAIL}.
        </li>
      </ul>

      <h2 className="text-lg font-semibold text-foreground">
        Google AdSense &amp; Advertising
      </h2>
      <p>
        We use <strong>Google AdSense</strong> to display advertisements. Google
        and its partners may use cookies to serve ads based on your prior visits
        to this website or other websites.
      </p>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          Google&apos;s use of advertising cookies enables it and its partners
          to serve ads to you based on your visit to our site and/or other sites
          on the Internet.
        </li>
        <li>
          You may opt out of personalized advertising by visiting{" "}
          <a
            href="https://www.google.com/settings/ads"
            className="text-accent hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Ads Settings
          </a>
          .
        </li>
        <li>
          Third-party vendors, including Google, use cookies to serve ads based
          on a user&apos;s prior visits to our website.
        </li>
      </ul>

      <h2 className="text-lg font-semibold text-foreground">Cookies</h2>
      <p>
        We use cookies and similar technologies to improve your experience,
        remember preferences, and support advertising. You can control cookies
        through your browser settings. Essential site functionality may still
        work if you disable non-essential cookies.
      </p>

      <h2 className="text-lg font-semibold text-foreground">
        Third-Party Services
      </h2>
      <p>We may use the following third-party services:</p>
      <ul className="list-disc space-y-2 pl-5">
        <li>Google AdSense (advertising)</li>
        <li>Google Analytics (website analytics, if enabled)</li>
        <li>Vercel (hosting)</li>
      </ul>
      <p>
        These services have their own privacy policies governing how they
        handle your data.
      </p>

      <h2 className="text-lg font-semibold text-foreground">Data Retention</h2>
      <p>
        Locally stored data (such as game scores) remains in your browser until
        you clear it. We do not store personal accounts unless you contact us
        directly via email.
      </p>

      <h2 className="text-lg font-semibold text-foreground">Your Rights</h2>
      <p>
        Depending on your location, you may have the right to access, correct, or
        delete personal data we hold about you. To exercise these rights, contact
        us at{" "}
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="text-accent hover:underline"
        >
          {CONTACT_EMAIL}
        </a>
        .
      </p>

      <h2 className="text-lg font-semibold text-foreground">
        Children&apos;s Privacy
      </h2>
      <p>
        Our site is intended for adults in a workplace context. We do not
        knowingly collect information from children under 13.
      </p>

      <h2 className="text-lg font-semibold text-foreground">Changes</h2>
      <p>
        We may update this Privacy Policy from time to time. Changes will be
        posted on this page with an updated date.
      </p>

      <h2 className="text-lg font-semibold text-foreground">Contact</h2>
      <p>
        For privacy-related questions, email{" "}
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="text-accent hover:underline"
        >
          {CONTACT_EMAIL}
        </a>
        .
      </p>

      <p className="text-xs">Last updated: July 5, 2026</p>
    </StaticPageLayout>
  );
}
