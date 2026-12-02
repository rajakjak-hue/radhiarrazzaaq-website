# Build Plan: case studies and lead flow

Written 2 December 2026 from a planning session. For the builder session. Read `AGENTS.md` and `WRITER-BRIEF.md` first; approved copy there wins over this file.

## Where Radhi is now

- Early stage. Proof so far: the healthcare SaaS pilot (first pilot project, client name withheld) and current ELA work. Results are small and have many outside factors.
- So: no paid call yet. Build trust first, add a fee after there are 3+ case studies or a few testimonials.
- Case studies must be honest: only numbers Radhi can defend, label "early stage", always include "What I learned".

## Goal

Visitor reads a blog post or case study, then starts a conversation (free at first), and Radhi knows which page sent them.

## Phase 1: case study template (start here)

Case studies are a content collection like `blog`. Mirror `src/content.config.ts` (`lang`, `translationKey`, `slug`, `title`, `summary`, `seoTitle`, `seoDescription`, `publishDate`, `draft`), plus: `client`, `industry`, `resultHeadline`, `metrics` (list of label, before, after, note).

Page order (modelled on a published agency case study, adapted):

1. Hero: title = result + how, not just project name. One-line summary.
2. Client: who, in one sentence.
3. The challenge: the problem and the constraint.
4. What I did: one short paragraph per decision, what changed and why. Include any small test.
5. Results: before and after with the baseline stated. Say "early stage" where true.
6. What I learned (and what I would do next).
7. CTA: `Discuss Your Lead Flow` (approved copy), linking to the enquiry flow with `?from=case-study-<slug>`.

Rules:

- English and Indonesian versions, same as the blog (`/work/` and `/id/work/`).
- Keep the `siteAvailability.caseStudies` gate. Flip it to `true` only when Radhi says so, after at least the healthcare SaaS pilot is written.
- Do not invent metrics or testimonials. Leave a clear placeholder and ask Radhi.

## Phase 2: lead capture (free)

- Use the existing homepage enquiry flow (`Contact` / `Discuss Your Lead Flow`).
- Read `?from=` and carry it as a hidden field. Blog posts use `?from=blog-<slug>`.
- Fields: name, business, what they need, contact (email or WhatsApp), source (hidden).
- Delivery: email to Radhi first. Optionally a Google Sheet row. No database yet.
- Spam protection: honeypot field, no CAPTCHA to start.
- Add a CTA block at the end of each blog post and case study.

## Phase 3: proof and follow-up (not a build task yet)

- Radhi offers 2 or 3 UMKM or startups a discounted or free pilot in exchange for a testimonial and permission to publish.
- Log every lead with source in one sheet. After a month, see which pages bring people.
- Auto-reply email on enquiry. Newsletter later.

## Phase 4: paid call (only after proof exists)

- Small fee, credited against the first project.
- Provider depends on Radhi's country (Stripe does not support Indonesian businesses; Xendit, Midtrans or PayPal do). Ask before choosing.
- Booking: Cal.com is the simplest option and can take payment itself.

## Release rules

Follow `AGENTS.md`: reset `preview` to match `main`, `npm run build`, `aislop scan`, push `preview`, share the preview link, wait for explicit approval, then merge. No browser or screenshots unless Radhi allows it for that task.

## Open questions for Radhi

1. Which country do payments go through (Phase 4)?
2. What numbers for the healthcare SaaS pilot and ELA are safe to publish?
3. WhatsApp or email as the main contact for leads?
