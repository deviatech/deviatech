import localFont from "next/font/local";
import { publishedArticle } from "@/lib/blog";
import type { Metadata } from "next";
import TherapistLanding from "@/features/therapist-landing/components/TherapistLanding";
import { en } from "@/features/therapist-landing/content/en";
import { therapistLandingJsonLd, therapistLandingMetadata } from "@/features/therapist-landing/lib/seo";

const fraunces = localFont({
  src: "../../../fonts/fraunces.woff2",
  weight: "100 900",
  variable: "--font-tl-display",
  display: "swap",
});

export const metadata: Metadata = therapistLandingMetadata(en);

export default async function TherapistWebsiteDesignPage({
  searchParams,
}: { searchParams: Promise<{ article?: string | string[] }> }) {
  const article = publishedArticle((await searchParams).article);
  const content = article
    ? { ...en, whatsappMessage: `${en.whatsappMessage}\nArticle: /blog/${article}` }
    : en;
  return (
    <>
      {therapistLandingJsonLd(en).map((schema) => (
        <script
          key={schema["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <TherapistLanding content={content} fontClassName={fraunces.variable} />
    </>
  );
}
