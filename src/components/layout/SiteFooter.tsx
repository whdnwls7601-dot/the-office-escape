import Link from "next/link";
import { CONTACT_EMAIL, LEGAL_LINKS, SITE_NAME } from "@/lib/constants/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border bg-sidebar">
      <div className="mx-auto max-w-4xl px-4 py-8 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <p className="text-sm font-semibold text-foreground">{SITE_NAME}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              A productivity-themed toolkit for corporate workers — dilemmas,
              email tone translation, and discreet mini-games.
            </p>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-muted">
              Pages
            </p>
            <ul className="mt-3 space-y-2">
              {LEGAL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE_NAME}. All rights reserved.</p>
          <p>
            Contact:{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-accent hover:underline"
            >
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
