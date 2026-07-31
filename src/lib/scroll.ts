/**
 * ScrollStack drives window scroll through Lenis, so programmatic jumps go
 * through the raw scroll API and let Lenis re-sync from the native position.
 */
export function scrollToId(id: string) {
  if (typeof window === 'undefined') return;
  const el = document.querySelector(id.startsWith('#') ? id : `#${id}`);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top, behavior: 'smooth' });
}

export function scrollToTop() {
  if (typeof window === 'undefined') return;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
