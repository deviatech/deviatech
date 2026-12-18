---
title: "Where should a clinic’s Google Maps booking link go?"
metaTitle: "Google Maps booking links for clinics with multiple locations"
excerpt: "Test whether each clinic’s Google Maps listing opens the right branch and shows what happens before an appointment is confirmed."
date: "2026-12-16"
updated: "2026-12-18"
tags: ["clinic-website", "appointment-booking"]
---

Send each eligible Google Business Profile’s appointment link to a page where a visitor can take the advertised action for that location. A general homepage leaves visitors to find the branch again. A shared booking tool can work if its link opens with the correct location already selected and keeps that selection as visitors proceed.

[Google’s business-link guidelines](https://support.google.com/business/answer/13769188?hl=en) require a location-specific destination and a way to complete the advertised action. Eligibility varies. A social profile or messaging link is not a replacement for the booking destination.

## Start from the listing on a phone

Open the clinic’s Google Maps listing, not the website’s navigation. Tap the appointment link and note the branch named on the first screen. If the booking tool asks you to pick a clinician or visit type, check that the branch is still correct on the next screen. Close the page, open a fresh private tab, and repeat from the other branch’s listing. This helps catch a booking tool that remembers the last location instead of respecting the incoming link.

For example, imagine a fictional Lahore practice with branches in Gulberg and Model Town. If both listings open a scheduler that defaults to Gulberg, the Model Town path fails even if visitors can eventually find a branch selector. Ask your developer or booking provider for a location-specific link, then retest both listings. Public links and invented scenarios are enough for the brief; don’t include patient records.

## Separate a request from a confirmed slot

Use “Request an appointment” on your site when staff still need to offer or confirm a time. Reserve “Book an appointment” for a flow that really reserves it. If you only offer staff-reviewed requests, check whether the specific Google action is eligible before putting a request form behind a booking link. See [how to choose between appointment requests and live booking](/blog/clinic-appointment-request-vs-online-booking) if you haven’t decided which process to use.

Check live links without sending a request or reserving a slot. On a test copy, use an invented enquiry to check that reception can see which branch it belongs to and that the acknowledgement doesn’t imply a confirmed appointment.

## What to hand your website developer

- The public listing and current appointment link for each eligible branch.
- The location a visitor should see before choosing a clinician or service.
- The wording that distinguishes a request received from a slot confirmed.
- A monitored contact route on the branch’s website if the scheduler is unavailable. Keep that fallback separate from the Google booking action.

Before you brief a developer, note the **expected branch**, the **branch actually shown**, and **the first screen where they differ**. If the correct branch opens and then switches after someone picks a visit type, say which choice triggers the switch. That helps separate a wrong listing link from a problem inside the scheduler. Use public URLs and a fictional scenario; you do not need to complete a booking.

Planning a practice website update? [Request a free homepage preview](/therapist-website-design?article=clinic-google-maps-booking-link#preview-request-form). If Google Maps opens the wrong branch, paste the two public links into the **Short note**. Please don’t include patient information.
