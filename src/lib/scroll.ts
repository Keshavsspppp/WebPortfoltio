/**
 * ScrollStack drives window scroll through Lenis, so programmatic jumps go
 * through the raw scroll API and let Lenis re-sync from the native position.
 */

/** animated scrolling is the thing the setting is asking us not to do */
function behavior(): ScrollBehavior {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
}

export function scrollToId(id: string) {
  if (typeof window === 'undefined') return;
  const el = document.querySelector(id.startsWith('#') ? id : `#${id}`);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top, behavior: behavior() });
}

export function scrollToTop() {
  if (typeof window === 'undefined') return;
  window.scrollTo({ top: 0, behavior: behavior() });
}
