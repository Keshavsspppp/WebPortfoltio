'use client';

import React from 'react';
import { useTheme } from '@/components/theme/ThemeProvider';

/**
 * Uiverse — "calm-chipmunk-70" by uiverse-astronaut.
 * https://uiverse.io/uiverse-astronaut/calm-chipmunk-70
 *
 * Markup kept 1:1 with the original, wired to the site theme.
 * checked === night.
 */
export default function DayNightSwitch({ showLegend = true }: { showLegend?: boolean }) {
  const { theme, setTheme } = useTheme();

  return (
    <label className="bc-switch cursor-target" title="Toggle day / night">
      <input
        className="bc-switch__input"
        type="checkbox"
        checked={theme === 'dark'}
        onChange={e => setTheme(e.target.checked ? 'dark' : 'light')}
        aria-label="Toggle day and night theme"
      />
      <span className="bc-switch__track" aria-hidden="true">
        <span className="bc-switch__icon bc-switch__icon--sun">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="4"></circle>
            <path d="M12 2v2"></path>
            <path d="M12 20v2"></path>
            <path d="m4.93 4.93 1.41 1.41"></path>
            <path d="m17.66 17.66 1.41 1.41"></path>
            <path d="M2 12h2"></path>
            <path d="M20 12h2"></path>
            <path d="m6.34 17.66-1.41 1.41"></path>
            <path d="m19.07 4.93-1.41 1.41"></path>
          </svg>
        </span>
        <span className="bc-switch__icon bc-switch__icon--moon">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"></path>
          </svg>
        </span>
        <span className="bc-switch__thumb"></span>
      </span>
      {showLegend && (
        <span className="bc-switch__legend">
          <span className="bc-switch__legend-on">Day</span>
          <span className="bc-switch__legend-off">Night</span>
        </span>
      )}
    </label>
  );
}
