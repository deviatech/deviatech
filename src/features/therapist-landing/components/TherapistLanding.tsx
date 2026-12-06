import Link from "next/link";
import localFont from "next/font/local";
import { getTemplate } from "@/features/templates/catalog";
import type { TherapistLandingContent } from "../content/types";
import LandingHero from "./LandingHero";
import TrustBar from "./TrustBar";
import ConceptShowcase from "./ConceptShowcase";
import BenefitsGrid from "./BenefitsGrid";
import DeviaTechBrandSection from "./DeviaTechBrandSection";
import ProcessSteps from "./ProcessSteps";
import PackageCards from "./PackageCards";
import LandingFaq from "./LandingFaq";
import PreviewRequestForm from "./PreviewRequestForm";
import styles from "../therapistLanding.module.css";

const fraunces = localFont({
  src: "../../../fonts/fraunces.woff2",
  weight: "100 900",
  variable: "--font-tl-display",
  display: "swap",
});

const inter = localFont({
  src: "../../../fonts/inter.woff2",
  weight: "100 900",
  variable: "--font-tl-body",
  display: "swap",
});

const vazirmatn = localFont({
  src: "../../../fonts/vazirmatn.woff2",
  weight: "100 900",
  variable: "--font-tl-persian",
  display: "swap",
});

const notoSansArabic = localFont({
  src: "../../../fonts/notosansarabic.woff2",
  weight: "100 900",
  variable: "--font-tl-urdu",
  display: "swap",
});

export default function TherapistLanding({ content }: { content: TherapistLandingContent }) {
  const childPsychologyDemo = content.locale === "en"
    ? getTemplate("little-fieldnotes")?.variants.find((variant) => variant.featured)?.demoUrl
    : undefined;

  return (
    <div
      data-therapist-landing
      data-locale={content.locale}
      lang={content.locale}
      dir={content.dir}
      className={`${styles.root} ${fraunces.variable} ${inter.variable} ${vazirmatn.variable} ${notoSansArabic.variable}`}
    >
      <LandingHero content={content} />
      <TrustBar content={content} />
      <ConceptShowcase content={content} />
      <div className="mx-auto max-w-6xl px-6 py-8">
        <Link href="/templates" className="underline underline-offset-4">
          {content.locale === "fa" ? "مشاهدهٔ قالب‌های Morrow، Luma و Alder" : content.locale === "ur" ? "Morrow، Luma اور Alder کے ڈیزائن دیکھیں" : "Compare Morrow, Luma and Alder therapist website templates"}
        </Link>
        {childPsychologyDemo && (
          <p className="mt-3 text-sm leading-7 text-[var(--tl-text-body)]">
            For child psychology,{" "}
            <a href={childPsychologyDemo} className="underline underline-offset-4">
              explore the Little Fieldnotes demo
            </a>
            {" "}for a fictional practice, not a client project.
          </p>
        )}
      </div>
      <BenefitsGrid content={content} />
      <DeviaTechBrandSection content={content} />
      <ProcessSteps content={content} />
      <PackageCards content={content} />
      {content.locale === "en" && (
        <p className="mx-auto max-w-6xl px-6 pb-8 text-sm leading-7 text-[var(--tl-text-body)]">
          Planning the budget for a psychology or therapy practice? Read our{" "}
          <Link href="/blog/clinic-website-cost-private-practice" className="underline underline-offset-4">
            clinic website cost guide
          </Link>
          {" "}to separate the build from recurring fees and optional support.
        </p>
      )}
      <LandingFaq content={content} />
      <PreviewRequestForm content={content} />
    </div>
  );
}
