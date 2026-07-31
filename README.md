# Keshav Diwan — Portfolio

A neo-brutalist / pixel-arcade portfolio built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS v4**, **GSAP**, **Motion**, **Three.js** and **Lenis**.

All content is placeholder copy for now — every string lives in one file: [`src/data/site.ts`](src/data/site.ts).

```bash
npm run dev        # http://localhost:3000
npm run build      # production build
npm run lint       # eslint (vendored components excluded)
npm run typecheck  # tsc --noEmit
npm run art        # regenerate the placeholder project art in /public
```

## UI libraries used

### React Bits — `src/components/reactbits/` (vendored verbatim from the official registry)

| Component | Where it's used |
| --- | --- |
| `PixelBlast` | Hero background — WebGL pixel field with click ripples and liquid distortion (`src/components/sections/Hero.tsx`) |
| `LogoLoop` | Tech-stack band, two lanes on a plane tilted back in 3D (`StackBand.tsx`) |
| `ScrollStack` | Project deck — cards pin, scale, rotate and blur into a stack (`Work.tsx`) |
| `ScrollFloat` | Every section title, scrubbed character-by-character (`ui/SectionHeading.tsx`) |
| `FlowingMenu` | Capability lanes with the hover marquee (`Craft.tsx`) |
| `StaggeredMenu` | Fixed site header + full-screen nav panel (`layout/SiteChrome.tsx`) |
| `Dock` | Fixed macOS-style bottom nav (`layout/SiteChrome.tsx`) |
| `TargetCursor` | Custom bracket cursor that snaps to `.cursor-target` elements (desktop + fine pointer only) |

These files are kept byte-for-byte upstream (only a `'use client'` directive was prepended) so they can be re-synced later. ESLint is relaxed for that folder in `eslint.config.mjs`; all skinning is done from `globals.css` with `.sm-scope` / `.flowing-menu-skin` overrides and per-instance props.

**Three exceptions — do not blind-overwrite these on a re-sync**, each marked with a comment at the patch site:

- `ScrollStack` — offsets are measured once instead of via `getBoundingClientRect` per card per frame (upstream forced 43 layouts per scroll event at six cards, and transform-aware rects fed each card's own transform back into its offset). Depth blur also sums neighbour progress so it ramps continuously instead of stepping 0 → 0.7 → 1.4.
- `PixelBlast` — upstream reads `visibilityRef` in the render loop but never writes it, so `autoPauseOffscreen` was dead code and the shader rendered at full rate for the whole session. Now backed by an `IntersectionObserver`.
- `FlowingMenu` — `MenuItemData` is now exported, `link` is optional, and an optional `onClick` was added. Most capability lanes are labels with hover art rather than links, so they render with no `href` (and no `cursor-pointer`) instead of one that goes nowhere; the DSA lane uses `onClick` to open the competitive-programming chooser.

### Uiverse — CSS kept verbatim in `globals.css`

| Component | Author | Where |
| --- | --- | --- |
| [`new-kangaroo-72`](https://uiverse.io/uiverse-astronaut/new-kangaroo-72) | uiverse-astronaut | Every CTA — `src/components/ui/PressButton.tsx` (`PressButton` / `PressLink`) |
| [`calm-chipmunk-70`](https://uiverse.io/uiverse-astronaut/calm-chipmunk-70) | uiverse-astronaut | Day/night theme toggle — `src/components/ui/DayNightSwitch.tsx` |

Their original CSS is unmodified; local additions (colour variants like `.ow-press-btn--accent`, and a `--sm` size) are appended in clearly-marked blocks below each.

### Hand-rolled 3D

- `ui/TiltCard.tsx` — pointer-driven perspective tilt with a radial glare and depth-layered children.
- `ui/Reveal.tsx` — IntersectionObserver + `rotateX` flip-up on first view.
- 3D marquee slab in the footer, and the tilted LogoLoop plane.

## Theming

`--color-*` palette tokens live in `@theme` (so the Uiverse CSS can read them directly), semantic tokens (`--bg`, `--fg`, `--surface`, `--edge`, `--hard`) swap on `html[data-theme]`, and `@theme inline` maps them to Tailwind utilities (`bg-bg`, `text-fg`, `border-edge`, …).

**The accent flips with the theme:** `--accent` is electric cyan `#22d3ee` on ink and cobalt `#2e5dd6` on paper (cyan only manages ~1.9:1 contrast against paper, so it cannot survive light mode). `--accent-fg` is whatever sits on top of it — ink on cyan, bone on cobalt — and `--accent-hover` is the pressed shade. Use `text-accent` / `bg-accent` / `text-accent-fg`, never raw `electric`, for anything that reads as *the* accent: the `SYSTEMS` headline, status LEDs, section markers, the footer marquee slab, the `accent` press-button variant, the switch thumb, `::selection`, and the FlowingMenu hover marquee.

Cyan is deliberately the same cool family as the light-mode cobalt, so the two themes read as one identity rather than two sites. It measures 10.9:1 on `--bg`.

One deliberate exception keeps the raw `electric` token: the Contact console card (it is `bg-ink` in both themes, so the dark-mode accent is the correct one there).

- `html[data-theme]` is the single source of truth; React reads it with `useSyncExternalStore` (`components/theme/ThemeProvider.tsx`), so there is no hydration mismatch.
- An inline `beforeInteractive` script applies the stored theme before first paint — no light-mode flash. It also adds `html.theme-booting`, which kills every transition until `ThemeProvider`'s mount effect removes it, so neither the stored theme nor the switch's hydrated position can animate on load.
- There is exactly **one** theme control (`.theme-dock` in `SiteChrome`): bottom-left on desktop, above the dock on phones.
- The Uiverse switch is themed by remapping its own `--bc-s-*` variables under `[data-theme="dark"]` — its CSS is never overridden. The StaggeredMenu panel is skinned the same way, off `--surface` / `--fg` / `--edge`, so it matches the site instead of being permanently white.
- Fonts: Pixelify Sans (display), VT323 (HUD numerals), JetBrains Mono (labels), Space Grotesk (body), all via `next/font`.

## Scroll model

`ScrollStack` runs with `useWindowScroll`, which means **it owns a window-level Lenis instance**. Consequences worth knowing before you refactor:

- `lenis/dist/lenis.css` is imported in `globals.css`.
- `SiteChrome` drives `ScrollTrigger.update()` off the GSAP ticker so `ScrollFloat` stays locked to the smooth scroll.
- Programmatic navigation goes through `src/lib/scroll.ts` (native `window.scrollTo`, which Lenis re-syncs from) — don't add a second Lenis instance.

## Swapping in real content

1. Edit `src/data/site.ts` — profile, stats, projects, services, skills, timeline, process, socials.
2. Drop real project images in `public/projects/` and point `project.image` at them (they're used as `background-image`, so any format works).
3. Replace `public/logo.svg` (dark header, cyan badge) and `public/logo-light.svg` (light header, cobalt badge).
4. `scripts/gen-placeholder-art.cjs` regenerates the pixel-art placeholders if you want more of them.

## Notes

- Every interactive element carries `cursor-target` so `TargetCursor` snaps to it.
- `prefers-reduced-motion` disables the CSS animation set; the React Bits components handle it internally.
- The dock drops to five items below 640px, and the theme switch moves above it — a seven-item dock is wider than a phone.
