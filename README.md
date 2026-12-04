# Shalu & Ashish · Wedding Invitation

A royal Indian digital wedding invitation built with **Next.js 15.5 (App Router) · React 19 · TypeScript · Tailwind CSS · Framer Motion · Lucide**.

All wedding details live in one file:
**`src/lib/wedding.ts`** — edit names, dates, venues and event timings there.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start   # production
```

The public URL (used for WhatsApp link previews and calendar data) is picked up automatically on Vercel.
For a custom domain, set it explicitly:

```bash
# .env.local (or the Vercel project's Environment Variables)
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## Deploy

Hosted on **Vercel**: every push to `main` deploys automatically. To set it up once, import this repository at
[vercel.com/new](https://vercel.com/new); the defaults (Next.js, `npm run build`) need no changes.

The WhatsApp / social link preview is `public/og-image.jpg` (1200×630).

## Change the content

| What | Where |
| --- | --- |
| Names, dates, timings, venues, family, phone numbers | `src/lib/wedding.ts` |
| Background music | `public/audio/wedding-theme.mp3` (currently "Aaj Sajeya"). Replace the file to change the song. If it is missing, a generated tanpura melody plays instead. |

## Artwork

All decorations live in `public/art/` as transparent WebP files and are used through `src/components/Art.tsx`.
The original JPEGs live in a local `design-assets/` folder, which is not committed (the site only needs the WebP copies).

To add or replace a decoration: put the JPEG (on a plain cream background) in `design-assets/`, remove the background
and convert it to WebP in `public/art/`, then add its name and size to the `art` map in `Art.tsx`.

The opening palace gate is built from `design-assets/new/royal_palace_arched_gate_doors.jpeg`, split into
`gate_frame.webp` (doorway cut out), `gate_door_left.webp` and `gate_door_right.webp`.

## Structure

```
src/
  app/            layout (fonts, SEO, JSON-LD), page
  components/     Envelope (loader + palace-gate opening), MusicProvider, Navbar, Petals,
                  FloatingControls, AddToCalendar, Art (artwork, dividers, corners), Ornaments (SVG motifs), ui
    sections/     Hero, Countdown, Story, Events, Family, Venue, Footer
  lib/            wedding (all content), calendar (Google + .ics), share
```
