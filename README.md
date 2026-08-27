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

**Six of these carry local patches — do not blind-overwrite them on a re-sync.** Each is marked with a comment at the patch site:

- `ScrollStack` — two patches. (a) Under `prefers-reduced-motion` it skips Lenis entirely and listens to native scroll instead; upstream builds the smooth-scroll instance unconditionally, which is the one thing that setting is asking us not to do. (b) Offsets are measured once instead of via `getBoundingClientRect` per card per frame (upstream forced 43 layouts per scroll event at six cards, and transform-aware rects fed each card's own transform back into its offset). Depth blur also sums neighbour progress so it ramps continuously instead of stepping 0 → 0.7 → 1.4.
- `PixelBlast` — upstream reads `visibilityRef` in the render loop but never writes it, so `autoPauseOffscreen` was dead code and the shader rendered at full rate for the whole session. Now backed by an `IntersectionObserver`.
- `LogoLoop` — the animation rAF used to run for the life of the page. Two lanes ship here, so two loops were driving a marquee that is offscreen for most of the scroll; an `IntersectionObserver` now parks the loop when the track leaves the viewport, reseeding the timestamp on resume so the pause does not show up as one long jump.
- `FlowingMenu` — `MenuItemData` is now exported, `link` is optional, and an optional `onClick` was added.
- `StaggeredMenu` — the panel is only moved offscreen by a transform, never `display: none`, so its six nav links and six social links stayed in the tab order while the panel was marked `aria-hidden`: keyboard users landed on invisible navigation. It now takes `inert` while closed. Escape also closes it and returns focus to the toggle, which upstream never wired up.
- `Dock` — upstream puts `aria-haspopup="true"` on every item, but they scroll the page; nothing pops up, so a screen reader announced a menu that never arrived. Removed, and `DockItemData` gained an optional `active` that sets `aria-current`. The hover tooltip is now `aria-hidden` — it repeats the item's own `aria-label`. Most capability lanes are labels with hover art rather than links, so they render with no `href` (and no `cursor-pointer`) instead of one that goes nowhere; the DSA lane uses `onClick` to open the competitive-programming chooser.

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

**The accent flips with the theme:** `--accent` is electric cyan `#22d3ee` on ink and cobalt `#2e5dd6` on paper (cyan only manages ~1.9:1 contrast against paper, so it cannot survive light mode). `--accent-fg` is whatever sits on top of it — a dark teal `#06181d` on cyan, bone on cobalt — and `--accent-hover` is the pressed shade. Use `text-accent` / `bg-accent` / `text-accent-fg`, never raw `electric`, for anything that reads as *the* accent: the `SYSTEMS` headline, status LEDs, section markers, the footer marquee slab, the `accent` press-button variant, the switch thumb, `::selection`, and the FlowingMenu hover marquee.

Cyan is deliberately the same cool family as the light-mode cobalt, so the two themes read as one identity rather than two sites. It measures 11.0:1 on `--bg`.

**The dark neutrals are cool, and that is load-bearing.** They used to sit at hue 42–60° — `--surface` was a 17%-saturated olive — under a 188° cyan. Warm base, cold accent, and hot tangerine/vermillion secondaries made three unrelated hue families, which is what made the cyan read muddy rather than electric. The neutrals now run 213–225°, 25° off the accent. Tangerine `#ff5a1f` stays as the single warm counterpoint, so it now reads as a deliberate complement instead of a third family. Keep new dark values in that band.

**`--edge` is a frame, not a highlight.** It was bone `#efece2`, which put every 2px rule at 16.7:1 against `--bg`; with the pixel-grid, scanlines and hard-shadows layered on, nothing receded and the accent had nothing to pop against. It is now `#939fb8` — 7.5:1 on `--bg`. The floor is about 3:1 (WCAG 1.4.11 for a UI boundary); below that the cards stop reading as cards. The ceiling is `--fg` at 17.7:1 — go near it and the frame competes with the text again, which is what bone was doing.

One deliberate exception keeps the raw `electric` token: the Contact console card (it is `bg-ink` in both themes, so the dark-mode accent is the correct one there). `--color-ink` stays warm because the paper theme reads it as `--fg` and `--edge`; at 4–5% lightness the hue is imperceptible against the cool `--bg`.

The dark palette is mirrored in four places that cannot read a CSS variable — `viewport.themeColor` in `layout.tsx`, `opengraph-image.tsx`, `StackBand`'s `fadeOutColor`, and the `FlowingMenu` colour props in `Craft`. Change the tokens and these need changing with them.

- `html[data-theme]` is the single source of truth; React reads it with `useSyncExternalStore` (`components/theme/ThemeProvider.tsx`), so there is no hydration mismatch.
- An inline `beforeInteractive` script applies the stored theme before first paint — no light-mode flash. It also adds `html.theme-booting`, which kills every transition until `ThemeProvider`'s mount effect removes it, so neither the stored theme nor the switch's hydrated position can animate on load.
- There is exactly **one** theme control (`.theme-dock` in `SiteChrome`): bottom-left on desktop, above the dock on phones.
- The Uiverse switch is themed by remapping its own `--bc-s-*` variables under `[data-theme="dark"]` — its CSS is never overridden. The StaggeredMenu panel is skinned the same way, off `--surface` / `--fg` / `--edge`, so it matches the site instead of being permanently white.
- Fonts: Pixelify Sans (display), VT323 (HUD numerals), JetBrains Mono (labels), Space Grotesk (body), all via `next/font`.

## Scroll model

`ScrollStack` runs with `useWindowScroll`, which means **it owns a window-level Lenis instance**. Consequences worth knowing before you refactor:

- `lenis/dist/lenis.css` is imported in `globals.css`.
- `SiteChrome` drives `ScrollTrigger.update()` off the GSAP ticker so `ScrollFloat` stays locked to the smooth scroll.
- Programmatic navigation goes through `src/lib/scroll.ts` (native `window.scrollTo`, which Lenis re-syncs from) — don't add a second Lenis instance. It drops to `behavior: 'auto'` under `prefers-reduced-motion`.
- Under `prefers-reduced-motion` there is no Lenis at all; `ScrollStack` tracks native scroll and the deck still stacks.

## Deployment

`metadataBase` must resolve to the real origin or every OG and Twitter image URL is built against `http://localhost:3000`, and links shared to LinkedIn, WhatsApp or Slack arrive with no preview card. `layout.tsx` reads `NEXT_PUBLIC_SITE_URL` first, then Vercel's `VERCEL_PROJECT_PRODUCTION_URL`, then falls back to localhost for dev. Set `NEXT_PUBLIC_SITE_URL` once there is a custom domain.

## Swapping in real content

1. Edit `src/data/site.ts` — profile, stats, projects, services, skills, timeline, process, socials.
2. Drop real project images in `public/projects/` and point `project.image` at them (they're used as `background-image`, so any format works).
3. Replace `public/logo.svg` (dark header, cyan badge) and `public/logo-light.svg` (light header, cobalt badge).
4. `scripts/gen-placeholder-art.cjs` regenerates the pixel-art placeholders if you want more of them.

## Load budget

Everything that animates forever is kept off the first screen's critical path — the hero was otherwise running five concurrent `requestAnimationFrame` loops before the visitor had scrolled anywhere.

- **`PixelBlast` waits for `requestIdleCallback`** (2.5s timeout) rather than mounting with `Hero`. `three` + `postprocessing` is a 526 KB chunk — a third of everything the page ships — and `dynamic()` alone still fetches it the moment Hero hydrates, landing it mid-load against the fonts, GSAP and the scroll rig.
- **`FlowingMenu` mounts on approach**, via `ui/InView`. Each lane holds a permanent GSAP marquee tween. Its container has a fixed height, so the space is held and nothing below it shifts — which matters, because `ScrollStack` measures every card offset once.
- **`LogoLoop` parks its rAF offscreen** (see the vendored patch above).

`InView` is only safe on a container that already has its own height. An empty box that later grows would move every offset below it, and `ScrollStack` would not re-measure.

## Notes

- Every interactive element carries `cursor-target` so `TargetCursor` snaps to it.
- `prefers-reduced-motion` disables the CSS animation set, skips Lenis and the WebGL hero entirely, and turns programmatic scrolling instant.
- The dock marks the section crossing the middle of the viewport (`SECTIONS` in `SiteChrome`) with `aria-current` and the accent border. Sections are listed there in page order; the phone subset is named in `NARROW_DOCK` rather than sliced, so adding a section cannot silently push Contact off the end.
- `Certs` only appears in the dock when `certifications` is non-empty, matching the section's own behaviour.
- The dock drops to five items below 640px, and the theme switch moves above it — a seven-item dock is wider than a phone.
