"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  LuBriefcase,
  LuLayers,
  LuBoxes,
  LuNewspaper,
  LuMail,
  LuMenu,
  LuX,
} from "react-icons/lu";
import { useArticleWhatsApp } from "@/lib/use-article-whatsapp";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";

const navLinks = [
  { label: "Templates", href: "/templates", icon: LuLayers },
  { label: "Work", href: "/#work", icon: LuBriefcase },
  { label: "Services", href: "/#services", icon: LuLayers },
  { label: "Stack", href: "/#stack", icon: LuBoxes },
  { label: "Blog", href: "/blog", icon: LuNewspaper },
  { label: "Contact", href: "/contact", icon: LuMail },
];

export default function Header({ publishedSlugs }: { publishedSlugs: string[] }) {
  const whatsappHref = useArticleWhatsApp(publishedSlugs);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const updateHeader = () => setIsScrolled(window.scrollY > 48);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b border-line-grid bg-paper/90 backdrop-blur transition-shadow duration-300 ${isScrolled ? "is-scrolled shadow-sm" : ""}`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 transition-[padding] duration-300 [.is-scrolled_&]:py-2.5">
        <Link
          href="/"
          className="flex origin-left items-center gap-2 font-display text-lg font-semibold tracking-tight text-ink transition-transform duration-300 [.is-scrolled_&]:scale-[0.82]"
        >
          <Image
            src="/logo/typography-logo-dark.png"
            alt="DeviaTech"
            width={140}
            height={32}
            style={{ width: "auto", height: "2rem" }}
            priority
          />
        </Link>
        <nav className="hidden gap-6 font-body text-sm text-ink-soft md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center py-2 text-ink-soft transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-amber"
            >
              <link.icon
                aria-hidden="true"
                className="h-[1.1rem] w-[1.1rem] shrink-0"
              />
              <span className="ml-2 max-w-[6rem] overflow-hidden whitespace-nowrap opacity-100 transition-[max-width,opacity,margin-left] duration-300 [.is-scrolled_&]:ml-0 [.is-scrolled_&]:max-w-0 [.is-scrolled_&]:opacity-0">
                {link.label}
              </span>
            </Link>
          ))}
        </nav>
        <Link
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          data-ga-event="whatsapp_click"
          data-ga-label="header"
          aria-label="Chat on WhatsApp"
          className="hidden items-center justify-center gap-2 rounded-sm bg-accent-amber px-4 py-2 font-body text-sm font-medium text-ink transition-[padding,transform] duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-amber [.is-scrolled_&]:px-2.5 md:flex"
        >
          <WhatsAppIcon aria-hidden="true" className="h-4 w-4 shrink-0" />
          <span className="whitespace-nowrap [.is-scrolled_&]:hidden">
            Chat on WhatsApp
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          className="flex items-center justify-center rounded-sm border border-line-grid p-2 text-ink transition-colors hover:border-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-amber md:hidden"
        >
          {isMenuOpen ? (
            <LuX aria-hidden="true" className="h-5 w-5" />
          ) : (
            <LuMenu aria-hidden="true" className="h-5 w-5" />
          )}
        </button>
      </div>
      {isMenuOpen && (
        <nav
          id="mobile-nav"
          className="mobile-menu-enter border-t border-line-grid bg-paper px-6 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center gap-3 rounded-sm px-2 py-3 font-body text-sm text-ink-soft transition-colors hover:bg-line-grid/40 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-amber"
                >
                  <link.icon aria-hidden="true" className="h-[1.1rem] w-[1.1rem] shrink-0" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
