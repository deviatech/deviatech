import type { MetadataRoute } from "next";
import { canPublishPrivacyPolicy, privacyPolicy } from "@/content/privacy-policy";
import { templates } from "@/features/templates/catalog";
import { site } from "@/content/site";
import { getAllPosts } from "@/lib/blog";
import { commercialPages } from "@/content/commercial-pages";
import { caseStudies } from "@/content/case-studies";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: site.url,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${site.url}/blog`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${site.url}/case-studies`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${site.url}/about`,
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${site.url}/contact`,
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${site.url}/therapist-website-design`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${site.url}/fa/therapist-website-design`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${site.url}/ur/therapist-website-design`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  return [
    ...staticRoutes,
    ...(canPublishPrivacyPolicy(privacyPolicy) && privacyPolicy.effectiveDate
      ? [{ url: `${site.url}/privacy-policy`, lastModified: privacyPolicy.effectiveDate }]
      : []),
    { url: `${site.url}/shopify-store-demo` },
    { url: `${site.url}/templates` },
    ...templates.map((template) => ({ url: `${site.url}/templates/${template.slug}` })),
    ...commercialPages.map((page) => ({
      url: `${site.url}/${page.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...caseStudies.map((caseStudy) => ({
      url: `${site.url}/case-studies/${caseStudy.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...getAllPosts().map((post) => ({
      url: `${site.url}/blog/${post.slug}`,
      lastModified: new Date(post.updated ?? post.date),
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
