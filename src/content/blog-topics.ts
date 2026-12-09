export const blogTopics = {
  shopify: {
    title: "Shopify stores",
    links: [
      { href: "/shopify-development-lahore", label: "Shopify store development in Lahore" },
      { href: "/shopify-store-demo", label: "Explore the Silt & Slip demo store" },
    ],
  },
  "private-practice": {
    title: "Therapist and clinic websites",
    links: [
      { href: "/therapist-website-design", label: "Website design for therapists" },
      { href: "/templates", label: "Compare therapist website templates" },
    ],
  },
  "web-and-apps": {
    title: "Websites and custom applications",
    links: [
      { href: "/web-development-lahore", label: "Business website development in Lahore" },
      { href: "/mvp-development", label: "MVP development for startups" },
      { href: "/custom-software-development-lahore", label: "Custom software development" },
    ],
  },
  "development-partners": {
    title: "Development partners",
    links: [
      { href: "/dedicated-development-team-pakistan", label: "Dedicated development teams in Pakistan" },
      { href: "/white-label-development-partner", label: "White-label development for agencies" },
    ],
  },
} as const;

export type BlogTopic = keyof typeof blogTopics;
export const blogTopicIds = Object.keys(blogTopics) as BlogTopic[];

export function blogTopicFor(tags: string[]): BlogTopic {
  if (tags.includes("clinic-website") || tags.includes("therapist-website")) return "private-practice";
  // A partner guide may also mention a technology the agency delivers.
  if (tags.includes("white-label") || tags.includes("dedicated-team")) return "development-partners";
  if (tags.includes("shopify")) return "shopify";
  return "web-and-apps";
}
