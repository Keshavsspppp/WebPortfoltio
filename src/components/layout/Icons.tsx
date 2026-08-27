import React from 'react';

const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'square' as const,
  strokeLinejoin: 'miter' as const,
  viewBox: '0 0 24 24',
};

export const IconHome = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}>
    <path d="M3 11 12 3l9 8" />
    <path d="M5 10v11h14V10" />
    <path d="M10 21v-6h4v6" />
  </svg>
);

export const IconGrid = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}>
    <rect x="3" y="3" width="7" height="7" />
    <rect x="14" y="3" width="7" height="7" />
    <rect x="3" y="14" width="7" height="7" />
    <rect x="14" y="14" width="7" height="7" />
  </svg>
);

export const IconUser = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}>
    <rect x="8" y="3" width="8" height="8" />
    <path d="M4 21v-3a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v3" />
  </svg>
);

export const IconSpark = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}>
    <path d="M12 3v6M12 15v6M3 12h6M15 12h6" />
    <rect x="10" y="10" width="4" height="4" />
  </svg>
);

export const IconMail = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}>
    <rect x="3" y="5" width="18" height="14" />
    <path d="m3 6 9 7 9-7" />
  </svg>
);

export const IconGithub = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}>
    <rect x="4" y="4" width="16" height="12" />
    <path d="M8 16v4M16 16v4M8 20h8" />
    <path d="M9 9h1M14 9h1" />
  </svg>
);

/** "in" squared off — the set has no curves outside IconUser's one arc */
export const IconLinkedin = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}>
    <rect x="3" y="3" width="18" height="18" />
    <rect x="6" y="6" width="2" height="2" />
    <path d="M7 11v6" />
    <path d="M12 17v-6h6v6" />
  </svg>
);

export const IconArrowUp = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}>
    <path d="M12 20V5" />
    <path d="m5 12 7-7 7 7" />
  </svg>
);

export const IconCert = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}>
    <rect x="4" y="3" width="16" height="13" />
    <path d="M8 7h8M8 11h5" />
    <path d="m9 16-1 5 4-2 4 2-1-5" />
  </svg>
);

export const IconTerminal = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}>
    <rect x="3" y="4" width="18" height="16" />
    <path d="m7 10 3 2-3 2M13 14h4" />
  </svg>
);
