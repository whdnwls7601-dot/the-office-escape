import type { Metadata } from "next";
import { StaticPageLayout } from "@/components/layout/StaticPageLayout";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/constants/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${SITE_NAME} for support, feedback, or inquiries.`,
};

export default function ContactPage() {
  return (
    <StaticPageLayout title="Contact Us">
      <p>
        We would love to hear from you. Whether you have feedback on a dilemma,
        a feature request, or a partnership inquiry — reach out anytime.
      </p>

      <div className="rounded-xl border border-border bg-surface-elevated p-6">
        <h2 className="text-base font-semibold text-foreground">Email</h2>
        <p className="mt-2">
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-lg text-accent hover:underline"
          >
            {CONTACT_EMAIL}
          </a>
        </p>
        <p className="mt-3 text-xs text-muted">
          We typically respond within 2–3 business days.
        </p>
      </div>

      <h2 className="text-lg font-semibold text-foreground">What to Include</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>Your name (optional)</li>
        <li>A clear subject line (e.g. &quot;Feature Request&quot; or &quot;Bug Report&quot;)</li>
        <li>A description of your question or feedback</li>
        <li>Your browser/device if reporting a technical issue</li>
      </ul>

      <h2 className="text-lg font-semibold text-foreground">
        Advertising &amp; Partnerships
      </h2>
      <p>
        For advertising or collaboration opportunities related to{" "}
        {SITE_NAME}, please email us with &quot;Partnership&quot; in the
        subject line.
      </p>

      <h2 className="text-lg font-semibold text-foreground">
        Privacy Requests
      </h2>
      <p>
        For data deletion or privacy-related requests, email us with
        &quot;Privacy Request&quot; in the subject line. See our{" "}
        <a href="/privacy" className="text-accent hover:underline">
          Privacy Policy
        </a>{" "}
        for details.
      </p>
    </StaticPageLayout>
  );
}
