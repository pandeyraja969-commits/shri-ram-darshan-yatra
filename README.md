# Shri Ram Darshan Yatra

Pilgrimage tours and travel website covering **Ayodhya**, **Varanasi (Kashi)**, **Vindhyachal**, **Chitrakoot**, and **Prayagraj**, plus combined circuits including the **Grand Four-Dham Sacred Circuit**. Built as a static HTML/CSS/JS site compatible with GitHub Pages.

## Key Features
- **Central Configuration (`config.js`)** — Edit business contact details, destinations, individual packages, approved pricing rules, FAQs, and terms in one place.
- **5 Independent Destinations & Dedicated Tour Pages** — Ayodhya Darshan Tour, Varanasi / Kashi Darshan, Vindhyachal Darshan, Chitrakoot Darshan, Prayagraj Darshan, and Grand Four-Dham Sacred Circuit (`#package/<id>`).
- **Honest Pricing** — Preserves existing owner-approved pricing on `Ayodhya Darshan Tour`, `Chitrakoot Darshan`, and combined circuits. New individual tours without approved pricing show **Request a Quote**.
- **Package Comparison** — Side-by-side comparison of **Silver**, **Gold**, and **Platinum** packages with live per-person and total estimated cost calculations. **Guide Only Service** is clearly separated so it is not confused with a full travel package.
- **7-Step Booking Request Flow** — Tour selection, dates, travellers, pickup hub, customer details with inline validation, price summary, and submission screen showing **Booking Request Received — Awaiting Owner Approval** with a unique reference (`SRDY-REQ-YYYYMMDD-XXXX`). No online payment is collected.
- **Owner Portal (Demo Mode)** — Located at `#owner` using browser `localStorage` only (no credentials or real customer PII in frontend code). Includes status filters, search, approve/reject/pending actions, WhatsApp follow-up links, and a checklist for connecting a real backend.
- **WhatsApp Integration** — Pre-filled enquiry buttons targeting `+91 9839288228` across package pages, comparison cards, booking confirmation, contact section, and footer.
- **SEO & Accessibility** — Open Graph metadata, Twitter cards, verified `TravelAgency` JSON-LD structured data, `robots.txt`, `sitemap.xml`, lazy-loaded images, and semantic HTML.

## Local Preview
```bash
python3 -m http.server 8000
```
Then open `http://localhost:8000`.
