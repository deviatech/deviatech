import type { Metadata } from "next";
import Link from "next/link";
import SheetFrame from "@/components/ui/SheetFrame";
import Card from "@/components/ui/Card";
import { getAllPosts } from "@/lib/blog";
import { site } from "@/content/site";

const description = "Buying guides for Shopify merchants in Pakistan, therapists choosing a practice website and founders planning a web app or MVP.";

export const metadata: Metadata = {
  title: "Blog | DeviaTech",
  description,
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "DeviaTech buying guides | Shopify, therapist websites and MVPs",
    description,
    url: "/blog",
    type: "website",
    images: [site.shareImage],
  },
};

export default function BlogIndexPage() {
  const posts = getAllPosts().sort((a, b) =>
    (b.updated ?? b.date).localeCompare(a.updated ?? a.date) || b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug),
  );

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${site.url}/blog` },
    ],
  };

  return (
    <SheetFrame number="B1" label="BLOG">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <p className="font-mono text-xs tracking-wide text-ink-soft">NOTES</p>
      <h1 className="mt-2 font-display text-2xl font-semibold text-ink md:text-3xl">
        Shopify, practice websites and web app guides
      </h1>
      {posts.length === 0 ? (
        <p className="mt-8 font-body text-ink-soft">No posts yet — check back soon.</p>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {posts.map((post) => (
            <Card key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-amber"
              >
                <p className="font-mono text-xs text-accent-rust">
                  {post.updated && post.updated !== post.date && "Updated "}
                  <time dateTime={post.updated ?? post.date}>{post.updated ?? post.date}</time>
                </p>
                <h2 className="mt-2 font-display text-lg font-semibold text-ink group-hover:text-accent-rust">
                  {post.title}
                </h2>
                <p className="mt-2 font-body text-sm text-ink-soft">{post.excerpt}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span key={tag} className="font-mono text-xs text-ink-soft">
                      #{tag}
                    </span>
                  ))}
                </div>
              </Link>
            </Card>
          ))}
        </div>
      )}
    </SheetFrame>
  );
}
