import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";

export function StaticPageLayout({
  children,
  title,
}: {
  children: React.ReactNode;
  title: string;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <article className="mx-auto max-w-3xl px-4 py-10 lg:px-8">
          <h1 className="mb-8 text-3xl font-bold text-foreground">{title}</h1>
          <div className="prose-site space-y-4 text-sm leading-relaxed text-muted">
            {children}
          </div>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
