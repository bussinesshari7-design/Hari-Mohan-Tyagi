# PRD — Shefali Business System Website

## Problem Statement
Build a modern, professional, mobile-friendly business website for **Shefali Business System** (Ghaziabad, India) — a 23+ year-old office automation & printing solutions company. Premium corporate design, blue + gold theme, SEO-optimised, with floating WhatsApp & click-to-call, customer inquiry form, testimonials, FAQ, brand showcase, and Google Maps.

## Architecture
- **Frontend**: React 19 + React Router v7 + Tailwind + shadcn/ui + Sonner toasts + react-hook-form + zod.
- **Backend**: FastAPI + Motor/MongoDB. Routes under `/api`.
- **DB**: MongoDB collection `inquiries`.

## User Personas
- **Business owner / Office admin** (Ghaziabad/NCR) seeking copiers, printers, projectors, AMC.
- **School/institute decision-maker** for interactive panels and duplicators.
- **Existing customer** needing service, AMC renewal, or consumables.

## Core Requirements (static)
- Pages: Home, About, Products, Services, Contact.
- 23+ Years Experience badge in hero.
- Featured products grid (6 categories).
- Brand strip: RISO, Konica Minolta, Kyocera, Vivitek, BenQ, Epson.
- Services: Installation, Maintenance, AMC, Repairs, Technical Assistance.
- Testimonials, FAQ (shadcn accordion).
- Floating WhatsApp + Call buttons (fixed bottom-right).
- Sticky responsive navbar with mobile hamburger.
- Contact: form, all 4 phones, email, address, GSTIN, embedded Google Maps.
- Premium navy (#0B192C) + gold (#D4AF37) theme; Outfit + Plus Jakarta Sans fonts.

## What's Been Implemented (2026-12-12)
- Full 5-page site with premium navy/gold theme.
- Backend: `POST /api/inquiries`, `GET /api/inquiries`, `GET /api/company`, `GET /api/health`.
- MongoDB persistence of customer inquiries.
- Validated inquiry form (react-hook-form + zod) with Sonner success/error toasts.
- Floating WhatsApp (wa.me/919810207518) & tel:+919810207518.
- Embedded Google Maps for the Sanjay Nagar address.
- SEO meta tags (title, description, keywords, OG) in `index.html`.
- Mobile-responsive across 375px → 1920px; tested via Playwright.
- Full data-testid coverage across nav, footer, products, services, FAQ, form, brands, floating buttons.

## Backlog (P0/P1/P2)
- **P1** Simple admin route to view inquiries (currently DB-only).
- **P1** Email forwarding of new inquiries (Resend/SendGrid) — needs API key from owner.
- **P2** Sitemap.xml + robots.txt + per-page meta tags via react-helmet.
- **P2** Product detail pages with model-level specs.
- **P2** Blog/news section for SEO depth on Ghaziabad keywords.
- **P2** WhatsApp Click-to-Chat prefilled per-product CTA.

## Next Tasks
- Optional: add admin auth + `/admin/inquiries` view.
- Optional: wire SendGrid/Resend so inquiries also email `shefalibusinesssystem@gmail.com`.
