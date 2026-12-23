# VISHWAJEET.GURU — The Code Alchemist (V2)
A live, procedurally modeled four-chapter WebGL portfolio. **V2 does not use the V1 raster scene illustrations.** The Next.js/React/TypeScript app uses Three.js, GSAP ScrollTrigger and Lenis. The previous version remains in Git history.

## Live worlds
- Canvas: rigged procedural character, articulated walking cycle, flexing coat mesh, lantern glow, animated ink sky and atmosphere.
- Engine: rotating 3D mechanical console, holographic-like orbital panels, operating pose and interactive skill modules.
- Worlds: four architectural floating islands, animated mesh positions, pointer raycasting and accessible case-study dialogs.
- Next: physically modeled portal arch, flowing procedural shader, moving rays and contact controls.
- Each chapter is rendered from live 3D objects. The compositor blends two rendered scenes with animated noise displacement, ink bleed and vermilion liquid edges. Scroll, chapter links and Auto Story advance the scene; no slideshow frames or canvas image billboards.
- Single WebGL renderer, one active scene outside transition, capped resolution, batched brush geometry, reduced-motion support, text fallback when WebGL unavailable.

## Setup
```sh
npm ci
npm run dev
npm run typecheck
npm run build
npm run preview
```
The static export is in out/. Deploy via Vercel's Next.js preset, or any static host. Node 20+ required. Set approved NEXT_PUBLIC_WHATSAPP_NUMBER with country code and digits only. The portfolio email is supplied in the design brief; verify it before public launch. Without a WhatsApp number, a public Instagram contact option is displayed. The existing resume PDF is public-safe.

## Architecture
- components/InkWorld.tsx: single renderer, camera, responsive projection, frame loop, raycasting and transition targets.
- components/world/geometry.ts: geometry builders, toon materials and ink outlines.
- components/world/character.ts: articulated humanoid with animated procedural coat.
- components/world/scenes.ts: four procedural stage builders, interactive objects and motion.
- components/world/shaders.ts: ink/cloud/paper and liquid transition GLSL.
- components/ComicPortfolio.tsx: accessible story controls, audio, project drawer and contact.
- lib/content.ts: project and profile metadata.

The visual approach is stylized 3D ink art, not a photorealistic or hand-drawn animation. Production GPU FPS varies by device. 
