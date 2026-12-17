---
title: "Why does Shopify charge shipping twice? A mixed-cart test for Pakistani stores"
metaTitle: "Shopify charging shipping twice? Test three carts"
excerpt: "Compare two products alone and together at the same destination. Find out whether a combined Shopify shipping charge is expected or needs fixing."
date: "2026-12-17"
tags: ["shopify", "shipping", "pakistan"]
buyerService: "shopify-development-lahore"
---

When two products each show PKR 250 delivery on their own but show PKR 500 together, Shopify may be combining two shipping rates into one checkout charge. That is not always an error. First decide whether the store intends to charge one fee for that cart or separate fees for two shipments. Then use three fresh checkouts to find where the fee changes.

## Compare three carts at the same destination

Pick the exact two variants that triggered the complaint. Use the same test delivery address, one unit of each included variant, and the same discount and delivery option where available. On a phone, stop as soon as checkout shows the shipping fee. Do not place a COD order, click Pay now or submit a test payment. Use a delivery address your team is authorised to use for testing, not a customer's address.

Copy this worksheet. Record only the destination city and postcode in your shared notes. If the intended delivery option disappears for one cart, mark that row as a failure rather than comparing it with a different option.

| Cart | Delivery option shown | Expected fee | Shown fee | Pass? |
|---|---|---:|---:|---|
| A only | … | … | … | … |
| B only | … | … | … | … |
| A + B | … | … | … | … |

**Fictional Lahore example:** a gift shop promises PKR 250 standard delivery for one parcel containing a ceramic mug and a gift box. Each item alone costs PKR 250 to ship. The mixed cart shows PKR 500, so that row fails the shop's policy. If the business really sends two parcels and discloses a fee for each, the same PKR 500 could be correct. The figures are illustrative, not courier prices.

## Check the shipping setup your store actually uses

- **Shipping profiles:** Find the profile and eligible fulfilment location for each variant. Shopify can combine applicable rates across profiles or location groups. Check final cart weight, discounts, rate names and any free-shipping threshold before changing settings. A single rate labelled “Shipping” can still contain two fees. See [Shopify's guide to combined shipping rates](https://help.shopify.com/en/manual/fulfillment/setup/shipping-profiles/combined-shipping-rates).
- **Shipping options by market:** If your store already uses this setup, check whether both items match rates within the same option or require different options or shipments. Within one eligible option, the highest matching flat or order-amount rate applies. Different options and split weight-based or calculated shipments can still add fees. See [how shipping options by market work](https://help.shopify.com/en/manual/fulfillment/setup/shipping-options/understanding-shipping-options-by-market).

If only the mixed cart fails, start with how the two variants ship together rather than changing every rate. After a change, repeat all three rows in fresh checkouts and verify one product that wasn't affected. Shopify's [shipping troubleshooting guide](https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates/troubleshooting) notes that an abandoned checkout can retain older rates.

## Give your developer a test they can repeat

Send the two public product links, the selected variants, test city and postcode, and the expected versus shown delivery fees. Leave out customer information, store passwords and payment details. If you need help diagnosing the setup, [see our Shopify setup service and its contact option](/shopify-development-lahore?article=shopify-mixed-cart-shipping-rates-pakistan). If the rate already passes and the next concern is cash collection or remittance, use the separate [COD launch checklist](/blog/shopify-cod-payments-meta-pixel-checklist).
