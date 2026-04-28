# edde — landing page redesign

A visual-first redesign of [edde.ai](https://edde.ai), built with Next.js 14 (App Router), TypeScript, Tailwind CSS, and Framer Motion. The page is built around a single thesis: **"One you. Infinite worlds."** — let the imagery do the selling instead of icon-grids and bullet lists.

## Design concept

| Section | What it does |
| --- | --- |
| **Hero** | A circular portrait morphs through 8 AI styles on a 1.8s loop. Drifting thumbnails ghost in and out at the edges. Headline + one-line sub + CTA. No feature bullets. |
| **Style gallery** | Bento mosaic — 8 large image tiles, one per style. Hover reveals "Try it" chip. Replaces the current icon-grid features section. |
| **Transformation** | Draggable before/after slider. Selfie ↔ cinematic AI portrait. Below it, the 3-step process collapsed to small chips with timestamps. |
| **Wall of creations** | Pinterest-style masonry grid. Hover reveals the prompt that made each image. Pure imagery as social proof. |
| **Features** | 4 image-led cards. The image *is* the explanation; copy is one line each. |
| **Pricing** | Plan cards with image headers. "Most popular" gets a gradient halo border. Feature list trimmed to 3 lines. |
| **Final CTA** | Full-bleed gradient mesh with floating thumbnails. Single headline: *What will you become?* |

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** with a centralized `edde` palette in `tailwind.config.ts`
- **Framer Motion** for the morphing portrait, drifting thumbs, scroll reveals
- Google Fonts: **Fraunces** (display serif) + **Inter** (body)

## Run it

```bash
cd edde-landing
npm install
npm run dev
```

Then open http://localhost:3000.

## Replacing imagery

All placeholder images live in [`lib/data.ts`](lib/data.ts), grouped by section. They currently point to Unsplash for portability — swap them with public edde.ai S3 URLs (or your own CDN) when ready. The S3 URLs on the live site are signed and expire, so don't hardcode those.

## Tweaking the look

- **Colors**: edit the `edde` palette block in `tailwind.config.ts`. The brand accents (`violet`, `magenta`, `amber`) feed the `bg-edde-gradient` and `text-edde-gradient` utilities used throughout the page.
- **Mood**: try swapping `bg-edde-mesh` for a brighter gradient if you want a more "playful daylight" feel — current mood is "magical night."
- **Animations**: tune the morph interval in `components/sections/Hero.tsx` (search `1800`).

## File map

```
app/
  layout.tsx        # Fonts + body shell
  page.tsx          # Single-page composition
  globals.css       # Reset + scrollbar + gradient text helper

components/
  site/Header.tsx
  site/Footer.tsx
  sections/Hero.tsx
  sections/StyleGallery.tsx
  sections/Transformation.tsx
  sections/CreationsWall.tsx
  sections/Features.tsx
  sections/Pricing.tsx
  sections/FinalCTA.tsx

lib/
  data.ts           # All mock imagery + plan content

tailwind.config.ts
next.config.mjs
tsconfig.json
package.json
```

## Notes & known caveats

- The Tailwind palette assumes a dark theme inspired by edde's existing dark logo + "AI Magic" branding. If the brand has lighter primary tokens you want me to match exactly, share a screenshot or the brand-kit hex codes and I'll retune.
- The hero portraits are the most impactful place to swap in real edde.ai outputs — pick 8 photos of the same person rendered in different styles for the cleanest morph.
- The before/after slider expects the two images to share roughly the same crop/composition for a believable comparison.
