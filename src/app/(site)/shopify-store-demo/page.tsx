import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SheetFrame from "@/components/ui/SheetFrame";
import { site } from "@/content/site";

const demo = "/store-demos/silt-and-slip";
const description = "Explore DeviaTech’s original Shopify ceramics theme through a working preview with PKR prices, size variants, local delivery and a sample cash-on-delivery order.";
const title = "Shopify store demo for a Pakistan retailer | Silt & Slip by DeviaTech";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/shopify-store-demo" },
  openGraph: {
    title, description, url: `${site.url}/shopify-store-demo`,
    images: [{ url: `${demo}/assets/ember-cup.webp`, width: 621, height: 621, alt: "The Ember cup from DeviaTech’s Silt & Slip store concept" }],
  },
};

const journeys = [
  ["Choose a size", "Compare the two Ember cup sizes. Add each one to your bag to see how variant prices and quantities carry through the order.", "products/ember-cup", "Try the Ember cup"],
  ["Find a piece", "Search for a glaze or product name, or browse the tableware collection to compare cups, bowls and plates.", "collections/tableware", "Browse tableware"],
  ["Compare delivery costs", "Once you have a piece in your bag, compare a sample PKR 250 Lahore delivery fee with free pickup. Confirm the test order to see its receipt.", "shipping", "Read the sample shipping terms"],
];

export default function ShopifyDemoPage() {
  return (
    <SheetFrame number="D1" label="STOREFRONT DEMO">
      <div className="grid items-center gap-8 md:grid-cols-2">
        <div>
          <p className="font-mono text-xs text-accent-rust">DEVIATECH STUDIO PROJECT</p>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-tight md:text-5xl">Silt &amp; Slip: a Shopify store demo for a ceramics retailer</h1>
          <p className="mt-5 max-w-xl leading-7 text-ink-soft">DeviaTech designed this sample store to show a Pakistani retailer how a customer can go from choosing a glaze to checking a delivery total. The catalogue and prices are illustrative.</p>
          <a className="mt-6 inline-block rounded-sm bg-accent-amber px-6 py-3 font-medium text-ink underline-offset-4 hover:underline" href={`${demo}/home.html`}>Explore the storefront →</a>
        </div>
        <Image src={`${demo}/assets/ember-cup.webp`} alt="The sample store’s ivory Ember cup with a terracotta handle" width={621} height={621} sizes="(max-width: 768px) 90vw, 42vw" priority />
      </div>
      <section className="mt-16 border-t border-line-grid pt-10">
        <h2 className="font-display text-2xl font-semibold">Try the shopping journey</h2>
        <div className="mt-6 grid gap-8 md:grid-cols-3">
          {journeys.map(([heading, body, path, label]) => (
            <div key={path}><h3 className="font-display text-xl">{heading}</h3><p className="my-3 leading-7 text-ink-soft">{body}</p><a className="text-accent-rust underline" href={`${demo}/${path}.html`}>{label}</a></div>
          ))}
        </div>
      </section>
      <section className="mt-12 max-w-3xl border-t border-line-grid pt-8">
        <h2 className="font-display text-2xl font-semibold">What goes into a live Shopify store?</h2>
        <p className="my-4 leading-7 text-ink-soft">We wrote the storefront in Shopify Liquid. This public preview renders the same templates with sample products. The bag and order confirmation run in your browser. A merchant installation uses Shopify’s cart and hosted checkout with the merchant’s own payment methods, delivery zones and policies.</p>
        <Link className="text-accent-rust underline" href="/shopify-development-lahore">See our Shopify development service and request an estimate</Link>
      </section>
    </SheetFrame>
  );
}
