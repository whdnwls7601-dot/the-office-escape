import type { Metadata } from "next";
import { StaticPageLayout } from "@/components/layout/StaticPageLayout";
import { CONTACT_EMAIL, SITE_NAME, SITE_URL } from "@/lib/constants/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for ${SITE_NAME}.`,
};

export default function TermsPage() {
  return (
    <StaticPageLayout title="Terms of Service">
      <p>
        By accessing and using <strong>{SITE_NAME}</strong> ({SITE_URL}), you
        agree to the following terms.
      </p>

      <h2 className="text-lg font-semibold text-foreground">
        1. Acceptance of Terms
      </h2>
      <p>
        If you do not agree with these terms, please do not use the website.
        Continued use constitutes acceptance of these terms and any future
        updates.
      </p>

      <h2 className="text-lg font-semibold text-foreground">2. Use of Service</h2>
      <p>
        {SITE_NAME} provides entertainment and productivity-themed tools for
        personal, non-commercial use. You agree to use the site lawfully and not
        to:
      </p>
      <ul className="list-disc space-y-2 pl-5">
        <li>Attempt to disrupt or hack the service</li>
        <li>Use automated bots to scrape or overload the site</li>
        <li>Reproduce content without permission</li>
        <li>Use tools to harass or send abusive communications to others</li>
      </ul>

      <h2 className="text-lg font-semibold text-foreground">
        3. Content Disclaimer
      </h2>
      <p>
        Dilemma scenarios, translated emails, game content, and blog articles
        are provided for entertainment and informational purposes only. They do
        not constitute professional, legal, or HR advice. Use your own judgment
        before sending any workplace communication.
      </p>

      <h2 className="text-lg font-semibold text-foreground">
        4. Intellectual Property
      </h2>
      <p>
        All original content, design, code, and branding on {SITE_NAME} are
        protected by copyright. You may not copy, redistribute, or create
        derivative works without written permission.
      </p>

      <h2 className="text-lg font-semibold text-foreground">
        5. Third-Party Links &amp; Ads
      </h2>
      <p>
        Our site may display advertisements from Google AdSense and link to
        third-party websites. We are not responsible for the content or
        practices of third-party sites or advertisers.
      </p>

      <h2 className="text-lg font-semibold text-foreground">
        6. Limitation of Liability
      </h2>
      <p>
        {SITE_NAME} is provided &quot;as is&quot; without warranties. We are not
        liable for any damages arising from your use of the site, including but
        not limited to workplace consequences of emails you send based on our
        tone translator.
      </p>

      <h2 className="text-lg font-semibold text-foreground">7. Termination</h2>
      <p>
        We reserve the right to restrict access to the site at any time for
        violations of these terms or for maintenance.
      </p>

      <h2 className="text-lg font-semibold text-foreground">8. Governing Law</h2>
      <p>
        These terms are governed by applicable local laws. Disputes shall be
        resolved in good faith through direct communication before formal
        proceedings.
      </p>

      <h2 className="text-lg font-semibold text-foreground">9. Contact</h2>
      <p>
        Questions about these terms? Email{" "}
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
