"use client";

import { usePathname } from "next/navigation";
import { site } from "@/content/site";
import { buildWhatsAppLink } from "./whatsapp";

export function useArticleWhatsApp(publishedSlugs: string[]) {
  const pathname = usePathname();
  const slug = pathname?.match(/^\/blog\/([^/]+)\/?$/)?.[1];
  const message = slug && publishedSlugs.includes(slug)
    ? `${site.whatsappDefaultMessage}\nArticle: /blog/${slug}`
    : site.whatsappDefaultMessage;
  return buildWhatsAppLink(message);
}
