import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { BLOG_POSTS } from "@/lib/data/blog-posts";
import { SITE_NAME } from "@/lib/constants/site";

export const metadata: Metadata = {
  title: "Blog",
  description: `Workplace tips, corporate culture, and survival guides from ${SITE_NAME}.`,
};

export default function BlogPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <div className="mx-auto max-w-3xl px-4 py-10 lg:px-8">
          <h1 className="text-3xl font-bold text-foreground">Blog</h1>
          <p className="mt-2 text-sm text-muted">
            Original articles on workplace culture, communication, and corporate
            survival from the {SITE_NAME} team.
          </p>

          <div className="mt-8 space-y-6">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.slug}
                className="rounded-xl border border-border bg-surface-elevated p-6 transition-colors hover:border-accent/30"
              >
                <div className="flex items-center gap-3 text-xs text-muted">
                  <time dateTime={post.date}>
                    {new Date(post.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </time>
                  <span>·</span>
                  <span>{post.readTime}</span>
                </div>
                <h2 className="mt-2 text-lg font-semibold text-foreground">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="hover:text-accent"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {post.excerpt}
                </p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-4 inline-block text-sm font-medium text-accent hover:underline"
                >
                  Read article →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
