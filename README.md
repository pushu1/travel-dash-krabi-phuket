# Travel Dash – Krabi + Phuket Getaway | 4 Nights / 5 Days

A luxury tropical Thailand travel landing page built with Next.js 14 (App Router), TypeScript, Tailwind CSS, and Framer Motion for **Travel Dash**.

## Package Overview
- **Destinations**: 2 Nights Krabi (Krabi Resort, Deluxe Room) + 2 Nights Phuket (Patong Bay Hill, 1 Bedroom Suite)
- **Flights**: Non-stop return Air India flights from Delhi
- **Experiences**: Phi Phi Island Tour (speedboat + lunch), Krabi 4 Island Tour (long-tail boat + lunch), Phuket City Tour
- **Pricing**: ₹1,01,000 per person (₹2,02,000 total for 2 travellers — quoted 23–27 December 2026 itinerary)
- **Seat-Hold Offer**: Hold Your Seats for Just ₹500!
- **Optional Add-ons**: Siam Niramit Ticket (₹3,000 — Buy 1, Get 1 Free!), Unlimited eSIM (₹800)

## Routes & API
- `/` — Full 15-section Krabi + Phuket landing page
- `/thank-you-thailand` (also served at `/thank-you`) — Confirmation page preserving lead details & package summary
- `/api/enquiry` — Lead validation, persistence (local `data/leads.json`, Vercel `/tmp`, memory fallback, optional `LEAD_WEBHOOK_URL`), and CSV export (`GET /api/enquiry?format=csv`)

## Google Ads Conversion Tracking
Configure optional environment variables in `.env.local`:
- `NEXT_PUBLIC_GOOGLE_ADS_ID`
- `NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL`
- `LEAD_WEBHOOK_URL`

Conversion events fire strictly after successful backend lead submission and are deduplicated per `leadId`.
