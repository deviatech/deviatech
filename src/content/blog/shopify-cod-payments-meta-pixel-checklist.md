---
title: "How to test Shopify COD, payments and purchase tracking in Pakistan"
metaTitle: "Shopify COD launch checklist for Pakistan"
excerpt: "Run a mobile test order from checkout to courier handoff. Check what happens when cash is collected, delivery fails or an order is cancelled."
articleCta: true
updated: "2026-12-09"
date: "2026-08-05"
tags: ["shopify", "pakistan", "cod", "payments", "meta-pixel", "launch"]
faqs:
  - question: "Is COD enough for a Pakistani Shopify store?"
    answer: "COD matters for most local audiences, but it isn't automatically enough on its own. Offer what your customers trust and what your team can reconcile at the end of the week. COD also carries its own failed-delivery and cash-handling costs, which don't show up until you're running volume."
  - question: "Can DeviaTech set up payment gateways?"
    answer: "We configure the agreed payment flow and test it end to end. Approval is the provider's decision, and they have their own business, banking and compliance requirements, so confirm eligibility with them before you advertise a payment method on your store."
  - question: "Do I need Meta Pixel on day one?"
    answer: "If you plan to run Meta ads or retargeting, yes. Set it up before launch and verify it before campaigns start. Tracking added after the traffic arrives leaves a gap you can never backfill."
  - question: "Can Meta Pixel fix a weak checkout?"
    answer: "No. Pixel data shows you where people drop off. It can't repair vague shipping terms, a failing payment flow, or an order confirmation that takes two days. Fix the operation, then measure it."
  - question: "How much does this setup cost?"
    answer: "It's part of a Shopify build, which starts from PKR 40,000 with us. The final number depends on catalogue size, theme work, integrations, shipping rules and how ready your content is."
  - question: "How long should pre-launch testing take?"
    answer: "One to two days on a finished store. A live order over mobile data, a real COD confirmation call, a dispatch, a returns scenario, and an event check in Meta Events Manager. That's far cheaper than diagnosing the same problems with ad spend running."
---

Before accepting a Shopify build in Pakistan, run one cash-on-delivery order from a customer’s phone through packing, delivery and reconciliation. Then rehearse the same order failing. Agree what the team and its reporting should show at each step.

Every Shopify launch we work on ends with an operational check before the password page comes off. In Pakistan, a store can look completely finished while the actual buying journey is broken underneath it.

The COD order never reaches the person packing boxes. The shipping policy describes a courier workflow nobody uses. Meta records a page view and misses the purchase. None of that shows up in a design review.

So we work through this list instead. It comes from our ecommerce projects, not from a theme setup guide, and it's worth finishing before you spend a rupee on ads.

## A sign-off sheet for a COD order

Imagine a merchant in Lahore preparing a test parcel. Staff use an agreed test item and control the contact details. If a courier or payment provider would charge for the test, agree the cost and test method before placing it.

| At this point | Ask the owner to show | Keep as evidence |
|---|---|---|
| Checkout completed | Payment terms and the delivery charge the customer saw | Order reference and expected total |
| Order confirmed | Who called or messaged and what happens if no one responds | Confirmation outcome available to the packer |
| Parcel returned undelivered | Where staff record the return and who checks the stock | One returned parcel traceable to one order |
| Courier remitted the cash | How staff match the remittance with the delivered order | Expected and received amounts with any deduction explained |

A purchase event at checkout answers a different question from cash received. Ask whoever runs advertising to show when the event fires, then ask finance to show when the same order becomes collected revenue. Record both definitions beside the launch report. Shopify describes how manual payments are handled in its [manual payment guidance](https://help.shopify.com/en/manual/payments/manual-payments).

If the merchant can complete the order but staff need a developer to reconcile the return, leave that item open at handover. The practical fix may be clearer staff instructions, an agreed export or an integration. Get each option priced against the same example.

## The short version

Test checkout completion and payment collection separately. A cash-on-delivery order can complete checkout while still unpaid in Shopify.

| Area | What to verify | Who owns it after launch |
|---|---|---|
| COD | A real order reaches the person who packs it, with a usable phone number | Order confirmation staff |
| Online payments | Provider eligibility, settlement, refunds, failed-payment handling | Owner or finance |
| Product pages | Consistent images, variants, sizes, delivery expectation on mobile | Content owner |
| Shipping and returns | Written policy that matches your actual courier operation | Fulfilment |
| Meta Pixel | View, add to cart, checkout and purchase events firing once, with values | Whoever runs ads |
| Customer response | WhatsApp, calls, DMs and order exceptions have a named owner | Named person, not "the team" |

## 1. Place a real order, on a real phone

A test order in admin proves nothing. Place an actual order from a phone on mobile data, then follow it all the way through notification, fulfilment, dispatch and the customer update.

For COD, confirm that:

- The phone number and address arrive in a usable format, visible to whoever confirms the order.
- One named person is responsible for confirming orders, and you've agreed how fast.
- Order status and fulfilment notes are clear enough for a small team to act on without asking.
- What happens when the customer doesn't answer is written down rather than improvised each time.
- Failed deliveries, exchanges and returns have somewhere to be recorded.
- The confirmation reaches the customer on the channel you actually monitor.
- The package can go out through the courier process you really use.

For online payments, check that your gateway works for your business registration, settlement account, currency and checkout flow. Then test a payment that fails, walk the refund path, and reconcile a day of orders against a settlement. Provider availability and Shopify integration options change, so verify current requirements rather than promising a gateway you haven't confirmed.

## 2. Make the product page work on a phone

Three different photo styles make a store look unfinished no matter how clean the code is. Use consistent images, clear variants, dimensions, material information and a delivery expectation.

Most of your customers will arrive from a phone, usually via Instagram or WhatsApp, so the first product screen has to answer the obvious buying questions fast.

Check it on a mid-range Android phone on mobile data, not on a desktop preview. How long before the first image appears? Are the price and add-to-cart visible without scrolling? Do the variant names mean anything to someone who has never seen your catalogue?

## 3. Match shipping and returns to your real operation

Buyers here already have reasons to hesitate before paying. A vague returns policy is one more.

State where you deliver, your dispatch window, delivery charges, what happens when a customer isn't home, and whether you accept exchanges or returns. Then check the operational side: does the courier collect from your area, how does tracking reach the customer, and what happens to an order with half an address? A nationwide delivery claim is only worth making if you can fulfil it.

Above all, don't publish a policy your team can't follow. If you confirm orders on WhatsApp and dispatch through a local courier, say that. Copying the language from a US store creates a promise you'll break by Thursday.

## 4. Verify Meta Pixel on the real flow

Installing the pixel is not the same as measuring the store. Verify the events in Meta's Events Manager test tool, and in your analytics reports where you have them, before any budget goes live.

| Event | Test it by | Watch for |
|---|---|---|
| PageView | Opening any page on mobile | Duplicate events from a theme and app both loading the pixel |
| ViewContent | Opening a product page | Missing product ID or value |
| AddToCart | Adding a variant, not just a default product | Event not firing on variant selection |
| InitiateCheckout | Starting checkout on a phone | Event lost on a redirect to a payment provider |
| Purchase | Compare a completed online payment, a decline that leaves checkout incomplete, and a completed COD checkout | Duplicate or missing events for the outcomes you intend to count, or a missing order value |

Shopify’s [`checkout_completed` event](https://shopify.dev/docs/api/web-pixels-api/standard-events/checkout_completed) records checkout completion. It does not tell you whether cash was collected. For a [manual payment such as COD](https://help.shopify.com/en/manual/payments/manual-payments), check that the order stays unpaid until your team receives the money and marks it paid. Check separately in Meta Events Manager what your integration records for each scenario. Keep a short record of the checkout outcome, Shopify payment status, Meta event and timestamp.

[Shopify test mode does not simulate COD](https://help.shopify.com/en/manual/checkout-settings/test-orders/processing-test-order). If you need to test COD end to end, arrange a controlled real order with the people who handle dispatch.

## 5. Give WhatsApp and missed calls a named owner

Most of your questions arrive in the first 48 hours. If nobody is watching WhatsApp, Instagram DMs, missed calls and half-finished orders during that window, you lose the exact customers who found you fastest.

Write down who handles product and sizing questions, COD confirmation and invalid phone numbers, delivery exceptions and unclear addresses, and payment failures where the customer needs another option. "The team" is not an owner.

## What a realistic launch budget looks like

Our focused Shopify projects start from **PKR 40,000**. That's a starting point rather than a universal quote, and product count, theme customisation, copy and images, integrations, shipping rules, analytics and launch support all move it.

Budget separately for what keeps running after launch:

| Cost | Paid to | Frequency |
|---|---|---|
| Shopify subscription | Shopify | Monthly |
| Domain | Registrar | Yearly |
| Paid apps | App vendors | Monthly |
| Courier charges | Courier | Per order |
| Payment provider fees | Provider | Per transaction |
| Ad spend | Meta, Google | Ongoing |

For the build side in more detail, see [Shopify store development cost in Pakistan](/blog/shopify-store-development-cost-pakistan).

## What we see go wrong most often

- Treating COD as a checkout option rather than an operations workflow.
- Publishing without placing one order the way a customer will: real phone, mobile data, real notification channel, real fulfilment.
- Loading every product before deciding which ones deserve the clearest launch pages.
- Promising same-day or nationwide delivery without checking courier coverage.
- Sending paid traffic before testing mobile checkout and purchase tracking.
- Burying the contact route, so a customer with a payment problem just leaves.

None of this is difficult. It's just easy to skip when you're excited to launch, which is exactly why we treat it as a checklist rather than a memory test. The [Ala Gallery case study](/case-studies/ala-gallery-ecommerce) shows the kind of local store this work is built around, and [moving from Instagram to an online store](/blog/instagram-to-online-store-pakistan) covers the decision that usually comes before this checklist does.

Want help preparing your store for launch? See our [Shopify development service in Lahore](/shopify-development-lahore?article=shopify-cod-payments-meta-pixel-checklist), or [use the project enquiry form](/contact?article=shopify-cod-payments-meta-pixel-checklist). Choose “Shopify store” and paste your store or catalog link in “What are you building?” if you have one.
