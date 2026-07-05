import type { Metadata } from "next";
import Link from "next/link";
import { StaticPageLayout } from "@/components/layout/StaticPageLayout";
import { CONTACT_EMAIL, SITE_NAME, SITE_URL } from "@/lib/constants/site";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${SITE_NAME} — a productivity toolkit for corporate workers.`,
};

export default function AboutPage() {
  return (
    <StaticPageLayout title="About The Office Escape">
      <p>
        <strong>{SITE_NAME}</strong> is a free online toolkit designed for
        office workers who need a moment of relief during the workday — without
        looking like they are slacking off.
      </p>

      <h2 className="text-lg font-semibold text-foreground">Our Mission</h2>
      <p>
        Modern corporate life is full of impossible choices, passive-aggressive
        emails, and meetings that could have been Slack messages. We built a
        platform that looks like a professional productivity suite on the
        surface, while offering genuinely useful (and entertaining) tools
        underneath.
      </p>

      <h2 className="text-lg font-semibold text-foreground">What We Offer</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong>Office Dilemmas</strong> — Weekly workplace &quot;would you
          rather&quot; scenarios with community vote results.
        </li>
        <li>
          <strong>Corporate Tone Translator</strong> — Transform raw thoughts
          into professional, boardroom-ready email language.
        </li>
        <li>
          <strong>Incognito Arcade</strong> — Quick mini-games with a built-in
          boss key that instantly switches to a fake spreadsheet.
        </li>
      </ul>

      <h2 className="text-lg font-semibold text-foreground">Who Is This For?</h2>
      <p>
        Remote workers, hybrid employees, startup survivors, and anyone who has
        ever stared at a calendar invite titled &quot;Quick Sync&quot; and felt
        their soul leave their body. If you have ever wanted to reply
        &quot;per my last email&quot; but wrote something polite instead, this
        site is for you.
      </p>

      <h2 className="text-lg font-semibold text-foreground">Editorial Content</h2>
      <p>
        We publish original articles on workplace communication, meeting
        culture, and corporate survival strategies in our{" "}
        <Link href="/blog" className="text-accent hover:underline">
          blog
        </Link>
        . All content is written for informational and entertainment purposes.
      </p>

      <h2 className="text-lg font-semibold text-foreground">Contact Us</h2>
      <p>
        Questions, feedback, or partnership inquiries? Reach us at{" "}
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="text-accent hover:underline"
        >
          {CONTACT_EMAIL}
        </a>{" "}
        or visit our{" "}
        <Link href="/contact" className="text-accent hover:underline">
          contact page
        </Link>
        .
      </p>

      <p className="text-xs">
        Last updated: July 2026 · {SITE_URL}
      </p>
    </StaticPageLayout>
  );
}
