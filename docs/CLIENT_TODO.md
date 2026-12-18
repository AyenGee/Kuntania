# Client TODO — everything we need from Kunta Nia

Every placeholder in the code is marked `TODO(CLIENT)`. This file is the checklist to work
through with the client. Tick items off as they are resolved and the code is updated.

Status: `content/client-copy.md` has **not** been supplied yet. Items marked _(copy)_ are
expected to be answered by it.

## 1. Business and legal details (`content/site.ts`)

- [ ] Registered business name
- [ ] Legal form (Pty Ltd / CC / sole proprietor)
- [ ] Company registration number
- [x] VAT: not a VAT vendor (keep `VAT_REGISTERED=false`)
- [ ] Physical (street) address — required by ECT Act s43
- [ ] Customer-facing email and phone number
- [ ] Information Officer name and email (POPIA)
- [ ] Social media URLs (Instagram, Facebook, TikTok)

## 2. Products _(copy)_

- [ ] Confirm product names (see section 10: now using the label names)
- [ ] Prices (ZAR, VAT-inclusive), compare-at prices if any
- [ ] Sizes (e.g. 100 ml), starting stock levels
- [ ] Full INCI ingredient lists for both products
- [ ] Shelf life and period-after-opening
- [ ] Allergen confirmation (mask: hydrolysed wheat protein / gluten, coconut)
- [ ] Real product photos + alt text
- [ ] Oil "How to use" steps: Scalp Care, Pre-Poo, Hot Oil Treatment, Sealing (LOC/LCO) & Protective Styles — **confirm**

## 3. Cosmetic claims — approve wording _(copy)_

Original client wording vs. softer wording used on the site (to be filled in once the
client copy arrives). Each needs `TODO(CLIENT): approve claim wording`.

| Original                                                       | Site wording                                                                                    | Approved |
| -------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | -------- |
| "Hair Growth" (product name)                                   | Kept for now — **flagged**                                                                      | [ ]      |
| "Stimulates follicles" / "enhance scalp circulation…"          | "Rosemary and castor oil help nourish the scalp for a healthy-feeling foundation for your hair" | [ ]      |
| "repairs weak strands"                                         | "helps strengthen strands against breakage"                                                     | [ ]      |
| "deeply penetrate" / "deep hydration directly into the cortex" | "deeply conditions and softens"                                                                 | [ ]      |
| "100% Botanical Blend"                                         | "Botanical-Rich Formula"                                                                        | [ ]      |
| "Free From Harsh Synthetics"                                   | "No sulfates, parabens, phthalates or silicones" — check against real ingredient list           | [ ]      |
| "Cruelty-Free"                                                 | Kept — no certification logo unless client is certified                                         | [ ]      |

## 4. Shipping (`content/site.ts`)

- [ ] Flat-rate courier fee
- [ ] Free-shipping threshold (or none)
- [ ] Pick-up point option (PUDO / Pargo) and its rate, or none
- [ ] Local collection option, or none
- [ ] Delivery times and delivery areas (for FAQ and Shipping policy)

## 5. Site copy _(copy)_

- [ ] Hero headline and text, trust badges, "how to use together" routine
- ~~Our Story, Our Philosophy, Our Commitment~~ (the Our Story page was removed at the client's request)
- [ ] FAQ answers reviewed (including pregnancy / children — "consult your doctor")
- [ ] Brand tagline and SEO description
- [ ] Logo, brand colours, fonts (designer to restyle via `src/styles/tokens.css`)

## 6. Policies — must be approved before launch

- [ ] Shipping & Returns (hygiene note on opened cosmetics; damaged/defective process)
- [ ] Terms & Conditions
- [ ] Privacy Policy (POPIA)
- [x] Policies approved by the client (DRAFT banner removed)

## 7. Accounts and credentials (client or developer to provide)

- [ ] Yoco account: Checkout API **test** secret key first, then the **live** secret key (app.yoco.com > Yoco Connect > Checkout API)
- [ ] SMTP / business email sender details; SPF, DKIM, DMARC on the domain
- [ ] Domain name and DNS access
- [ ] Analytics choice (Plausible or Umami) or none
- [ ] Owner admin email address

## 8. Added in Phase 2 (draft content awaiting client review)

- [ ] FAQ (`content/faq.ts`): all 7 draft answers need review. Pregnancy and children answers say "consult your doctor" (marked `sensitive`); confirm wording.
- [ ] Policy drafts in `content/policies/` (`shipping-returns.md`, `terms.md`, `privacy.md`): fill every `TODO(CLIENT)`, then have a legal professional review. A red DRAFT banner shows until `POLICIES_APPROVED=true` in production.
- [ ] Privacy policy: name the courier, email, hosting and analytics providers and where data is stored; confirm retention periods.
- [ ] Newsletter consent wording and welcome email text (`src/lib/email/templates.ts`)
- [ ] Hero headline/body (`content/home.ts`), page SEO titles/descriptions (`content/pages.ts`)
- [ ] OWNER_EMAIL: where contact messages are sent

## 9. Added in Phase 3 (catalogue)

Seeded values in `content/products.ts` are **placeholders**. Replace them (or edit in /admin after seeding):

- [ ] Real prices (placeholders: R100.00 oil, R150.00 mask), compare-at prices, sizes, stock
- [ ] Full INCI lists, shelf life / period-after-opening
- [ ] Approve all claim wording on the product pages (benefits, descriptions, "Cruelty-Free", "No sulfates, parabens, phthalates or silicones")
- [ ] Confirm the oil's four uses and steps; confirm mask directions and leave-on time
- [ ] Confirm allergen notice (mask: hydrolysed wheat protein / gluten, coconut) and warnings text
- [ ] Real product photos (replace the SVG placeholders in `public/images/products/`) and alt text
- [ ] Product SEO titles/descriptions

## 10. From the client's brochure (applied to the site; confirm each)

Read from the two brochure images supplied in chat. Treat as likely answers to confirm:

- [ ] **Product names on the labels:** "Hair Growth Oil" (Rosemary & Vitamin E, 100ml) and "Pre-wash Strengthening Mask" (Hibiscus & Fenugreek, 250ml; renamed November 2026). The site now uses these label names (slugs `hair-growth-oil`, `pre-wash-conditioning-mask`). Confirm final names, and that "Hair Growth" is acceptable (claims review).
- [ ] **Sizes:** both 100 ml per the labels.
- [ ] **Key ingredients:** oil: rosemary, vitamin E; mask: hibiscus, fenugreek. Full INCI still required.
- [ ] **Mask directions (brochure):** apply to rinsed hair root to tips, leave 20 minutes, rinse thoroughly, shampoo and condition; use every 2 to 3 weeks.
- [ ] **Oil directions (brochure):** a few drops to the scalp with the dropper, massage 3 to 5 minutes. (The oil's other uses in our draft are still unconfirmed.)
- [ ] **Care and storage (brochure):** store cool, dry, away from direct sunlight; avoid getting water into jars; patch test on inner elbow.
- [ ] **Brand line:** "Growth with purpose". Social: Instagram and TikTok @kunta.nia. Website on brochure is a template placeholder.
- [ ] **Castor oil:** our soft claim says "rosemary and castor oil" (from the build brief) but the label lists rosemary and vitamin E. Confirm whether castor oil is in the formula; otherwise reword.
- [ ] **Brochure claims to review before reuse on the site:** "results-driven", "restorative", "support healthy length retention", "deeply hydrate, strengthen", "clean" (see section 3).
- [ ] **Brand colours and fonts:** palette sampled from the brochure into `src/styles/tokens.css` (maroon #592c29, dusty rose #a27464, cream #fff9f1); confirm against a brand guide. Display font on the brochure is a heavy high-contrast serif; Gloock is an approximation.
- [ ] **Photos:** brochure images are Canva stock models and product shots. Confirm licensing/ownership before using on the website; get original product photos.

## 11. Payments (Phase 5)

- [ ] Yoco account verified for online payments, with the Checkout API live secret key (`sk_live_...`) available
- [ ] Client's website domain added and verified in Yoco (live keys need it; test keys do not)
- [ ] Decide who handles refunds in the Yoco portal (the admin only records them)
- [ ] Confirm the 48-hour unpaid-order expiry (`content/site.ts`, `store.pendingOrderExpiryHours`)
- [ ] `CRON_SECRET` set in Vercel so the daily cleanup job can run

## 12. Emails (Phase 6)

All wording is in `content/emails.ts`. Review each email before launch:

- [ ] Order confirmation: processing/packing time ("what happens next")
- [ ] Cancelled and refunded emails: refund timing and wording
- [ ] Sender address (`EMAIL_FROM`) and `OWNER_EMAIL` (receives new-order alerts and contact messages)
- [ ] SMTP provider details; SPF, DKIM and DMARC records on the sending domain
- [ ] Email branding (logo, colours): `src/lib/email/layout.ts`

## 13. Admin (Phase 7)

- [ ] Owner's admin email and a strong password (12+ characters). Create with `npm run admin:create -- <email> "<name>"`
- [ ] Admin sessions last 8 hours, then the owner signs in again. Confirm that's acceptable
- [ ] Owner to review the order actions: cancelling a **paid, unshipped** order puts its stock back; refunds are _records only_ (the actual refund is made in the Yoco portal)
- [ ] Product photos are still file-based (`public/images/products`): the owner can't upload photos in v1

## 14. Hardening (Phase 8)

- [ ] A default **social share image** (`public/og.jpg`, about 1200x630) so links shared on WhatsApp, Facebook and X show a preview. Then switch `twitter.card` to `summary_large_image` in `src/app/layout.tsx`
- [ ] A **logo** file (for the Organization structured data and emails)
- [ ] Analytics choice (Plausible or Umami) and its settings (`ANALYTICS_*`); none is loaded until configured

## 15. Launch (Phase 9)

- [ ] **Legal check on returns:** have a legal professional confirm how the ECT Act s44 cooling-off right and the Consumer Protection Act apply to opened cosmetics, and align the Shipping & Returns policy and Terms with it. The current draft (opened products not returnable unless defective) must not go live unchecked
- [ ] Ask the legal adviser whether the Information Officer must be registered with the Information Regulator (POPIA)
- [ ] Decide who owns each account (domain, hosting, database, Yoco, email, analytics): they should be in the client's name
- [ ] Real product photo files delivered to the developer (the owner then selects them in the admin)
- [ ] Work through [`LAUNCH_CHECKLIST.md`](LAUNCH_CHECKLIST.md)

## 16. Photos and logo (design pass, October 2026)

Source: 14 phone images supplied by the client. Prepared for the web by `scripts/prepare-images.py`.

- [ ] **7 of the 14 images look AI-generated** (they carry a small Gemini sparkle mark, now cropped off) and the product label text in them is wrong in places ("Hlbiscus", "Vltamin E", "OlI"). Used only for atmosphere: the oil-on-scalp image (How to use card). The other AI images (satin bottles, mask + oil on brown, diagonal split, brand card, logo on satin) are **not used** yet. Client to confirm she is happy with AI imagery and that the tool's terms allow commercial use
- [ ] Real product photos in use: the range photo (home banner and story band), oil bottles and mask jars (product cards and pages). Ask for **more real photos**: a single oil bottle and a single mask jar on a clean background, and a landscape lifestyle shot, would improve the product pages
- [ ] **Clean logo file** (transparent PNG or SVG). The emblem on the site was extracted from an AI-generated poster; the "KUNTA NIA" wordmark is set in the site's heading font instead, because the poster lettering couldn't be separated from its background
- [ ] Confirm the announcement-bar text ("Delivery anywhere in South Africa") and add the flat shipping fee when decided (`content/site.ts`)
- [ ] Approve the new homepage wording in `content/home.ts` (hero line, story, three "Why Kunta Nia" cards, how-to-use steps)

## 17. Answers received (October 2026) and what is still open

Applied to the site from the client's reply: business details, sizes (oil 100 ml, mask 100 ml), prices (oil R110, mask R150, combo R230), stock (20 / 20 / 5), shelf life, R87 delivery to major cities and metros, R120 to rural and remote areas (free over R450), door-to-door only, 1 day to pack, 2 to 4 days delivery, customer pays return shipping, announcement bar text, "cruelty-free" removed, castor oil confirmed, seal-in-moisture wording.

Still open:

- [ ] **Collection** (free, Randburg, Johannesburg): confirm the exact collection address, the days/times customers can collect, and the wording in `shipping.localCollection` (content/site.ts) and `emailCopy.collection` (content/emails.ts)
- [ ] **BobGo integration** (orders synced to the BobGo dashboard): needs the BobGo API access and a build step; not started
- [ ] **Delivery-area list**: which towns or postal codes count as "major cities and metropolitan areas". The restriction is built (`deliveryArea` in `content/site.ts`) but OFF until the list exists
- ~~Mask size~~: confirmed 100 ml, matches the label
- [ ] **Combo**: confirm the name ("Kunta Nia Combo"), supply a photo, shelf life, and whether to show the R260 "was" price
- [x] **VAT**: not a VAT vendor
- [ ] **Registration number**: confirm a sole proprietor has none to show
- [ ] **Information Officer email**: the business email is used for now
- [ ] **Full INCI ingredient lists** for both products (castor oil is in the oil)
- [ ] **Returns wording**: the customer pays return shipping for change-of-mind returns; faulty or damaged goods are at our cost. Lawyer to confirm (ECT Act s44, Consumer Protection Act)
- [ ] **"Hair Growth" name**: kept at her request; the on-page copy stays at the softened wording. A name that promises growth still needs evidence behind it

## Shipping zones (added November 2026)

- [ ] **Confirm the list of metro postal codes** in `content/site.ts` (`shipping.metroPostalCodeRanges`). It is a starting list from the main metro ranges, not the courier's own zones. Any valid postal code outside it is charged the rural / remote rate (R120); everything inside is R87.
- [ ] Confirm that **free delivery over R450** applies in both zones (it currently does).

## Client changes, November 2026

- [x] Business email is now kuntania.contact@gmail.com (site, policies). Automatic emails are switched off: the owner writes to customers by hand.
- [x] Mask renamed **Pre-wash Strengthening Mask** (250 ml), full ingredient lists for the mask and the oil, free scrunchie in the combo description.
- [x] New mask photos, the mask "How to use" photo and one combo photo received and added.
- [ ] **Still to come:** a second combo photo.
- [ ] **Label typo:** in two of the new mask photos the jar label reads "Strengthoning" (the other jar in the same photo reads "Strengthening"). Check the printed labels.
