'use client';

import React, { useEffect, useState } from 'react';
import { profile } from '@/data/site';

/**
 * Live clock pinned to Asia/Kolkata, so it reads Keshav's local time no matter
 * where the visitor is. Renders the static timezone label until mount — that
 * keeps SSR and the first client render identical (no hydration mismatch) and
 * still says something useful if JS never runs.
 */
const fmt = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hourCycle: 'h23',
});

export default function LocalTime({ className = '' }: { className?: string }) {
  const [now, setNow] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className={className} title="Keshav's local time (IST)">
      {now ? `${now} IST` : profile.timezone}
    </span>
  );
}
