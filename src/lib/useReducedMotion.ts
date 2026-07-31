'use client';

import { useEffect, useState } from 'react';

/**
 * Tracks `prefers-reduced-motion`. Starts false so SSR and the first client
 * render agree; the effect corrects it before paint matters.
 *
 * The CSS in globals.css already stops keyframe animations. This is for the two
 * things CSS cannot reach: the WebGL pixel field and the custom cursor.
 */
export default function useReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  return reduced;
}
