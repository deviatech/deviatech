import type { Metadata } from "next";
import Link from "next/link";
import SheetFrame from "@/components/ui/SheetFrame";
import Card from "@/components/ui/Card";
import { getAllPosts } from "@/lib/blog";
import { blogTopicFor, blogTopicIds, blogTopics } from "@/content/blog-topics";
import { site } from "@/content/site";

const title = "Shopify, Therapist Website & App Development Guides | DeviaTech";
const description = "Compare Shopify store costs in Pakistan, plan a therapist website, or scope a web app. DeviaTech’s guides cover budgets, booking, hiring and launch decisions.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog" },
  openGraph: { title, description, url: "/blog", type: "website", images: [site.shareImage] },
};

export default function BlogIndexPage() {
  const posts = getAllPosts();
  const sections = blogTopicIds.map((id) => ({
    id,
    ...blogTopics[id],
    posts: posts.filter((post) => blogTopicFor(post.tags) === id),
  })).filter((section) => section.posts.length > 0);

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
      <h1 className="max-w-3xl font-display text-2xl font-semibold leading-tight text-ink md:text-4xl">
        Shopify, therapist website and app development guides
      </h1>
      <p className="mt-4 max-w-2xl font-body leading-7 text-ink-soft">
        Find out what a Shopify launch costs in Pakistan, how patients will book through a practice website,
        or what to put in a brief for your first app.
      </p>
      {sections.length === 0 ? (
        <p className="mt-8 font-body text-ink-soft">No guides have been published yet.</p>
      ) : (
        <nav aria-label="Guide topics" className="mt-6 flex flex-wrap gap-x-6 gap-y-3 border-y border-line-grid py-4 font-body text-sm">
          {sections.map((section) => (
            <a key={section.id} href={`#${section.id}`} className="text-accent-rust underline underline-offset-4">
              {section.title}
            </a>
          ))}
        </nav>
      )}
      {sections.map((section) => (
        <section key={section.id} id={section.id} aria-labelledby={`heading-${section.id}`} className="mt-12 scroll-mt-24">
          <h2 id={`heading-${section.id}`} className="font-display text-xl font-semibold text-ink md:text-2xl">
            {section.title}
          </h2>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 font-body text-sm">
            {section.links.map(({ href, label }) => (
              <li key={href}><Link href={href} className="text-accent-rust underline underline-offset-4">{label}</Link></li>
            ))}
          </ul>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {section.posts.map((post) => (
              <Card key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-amber"
                >
                  <p className="font-mono text-xs text-accent-rust">
                    {post.updated && post.updated !== post.date ? "Updated " : "Published "}
                    <time dateTime={post.updated ?? post.date}>{post.updated ?? post.date}</time>
                  </p>
                  <h3 className="mt-2 font-display text-lg font-semibold text-ink group-hover:text-accent-rust">
                    {post.title}
                  </h3>
                  <p className="mt-2 font-body text-sm leading-6 text-ink-soft">{post.excerpt}</p>
                </Link>
              </Card>
            ))}
          </div>
        </section>
      ))}
    </SheetFrame>
  );
}
