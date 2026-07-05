import Link from "next/link";
import { LEGAL_LINKS, SITE_NAME } from "@/lib/constants/site";

export function SiteHeader() {
  return (
    <header className="border-b border-border bg-background/80 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-4 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-sm font-bold text-white">
            OE
          </div>
          <span className="text-sm font-semibold text-foreground">
            {SITE_NAME}
          </span>
        </Link>

        <nav className="hidden items-center gap-5 sm:flex">
          {LEGAL_LINKS.slice(0, 3).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
