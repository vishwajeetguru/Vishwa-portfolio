# VISHWAJEET.GURU — The Code Alchemist
A scroll-driven, four-chapter illustrated portfolio for Vishwajeet Gawarguru. Next.js App Router, React, TypeScript, Tailwind CSS, GSAP ScrollTrigger, Lenis and an optional Three.js particle layer. Artwork from the supplied concept frames is optimized and split into responsive WebP layers; navigation, text, stack controls, case studies and contact actions are real HTML.

## Run locally
```sh
npm ci
npm run dev
```
Open http://localhost:3000. To verify the production build:
```sh
npm run typecheck
npm run build
npm run preview
```
Open http://localhost:8080 for the static export. Needs Node 20+.

## Chapters
- Canvas: introductory story, ambient lantern glow, animated inset panels.
- Engine: interactive tech badges and a performance target gauge.
- Worlds: four interactive illustrated monolith hotspots, keyboard-accessible case-study dialog.
- Next: email composer, WhatsApp configuration, public-safe resume PDF, back-to-top.

Muted audio by default, opt-in ambience synthesized locally by Web Audio. CSS/HTML remains usable without WebGL; mobile chapter stacks, reduced-motion preferences and keyboard controls are supported. The protagonist is a layered still illustration with animated light and panel motion, not a rigged or frame-by-frame walking model.

## Vercel deployment
Import this repository, choose the Next.js preset, use default build command `npm run build`. Static export: `out/`. No API keys or backend required. Set `NEXT_PUBLIC_WHATSAPP_NUMBER` to the approved public number with country code, digits only (otherwise the contact option provides Instagram). Set `NEXT_PUBLIC_BASE_PATH` only if deploying under a subdirectory, e.g. `/Vishwa-portfolio`. Your email address in `lib/content.ts` uses the supplied design brief. Verify inbox/domain and WhatsApp before client launch.

## Update artwork and copy
Replace `public/scenes/chapter-01.webp` through `chapter-04.webp` with 1210×547 scene art or update the crops using `python scripts/prepare-art.py /path/to/reference`. The mobile and detail WebPs are independent layers. Update project descriptions, public links and skill details in `lib/content.ts`; verified project metrics can be added later. The 95+ gauge indicates a performance target, not a measured Lighthouse score. Replace the included public-safe resume PDF with the final approved resume as desired.

No personal phone number, private source assets or credentials are embedded.
