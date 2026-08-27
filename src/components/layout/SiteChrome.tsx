'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import StaggeredMenu from '@/components/reactbits/StaggeredMenu';
import Dock from '@/components/reactbits/Dock';
import DayNightSwitch from '@/components/ui/DayNightSwitch';
import { useTheme } from '@/components/theme/ThemeProvider';
import { allProfiles, certifications, navItems, socials, profile } from '@/data/site';
import { scrollToId, scrollToTop } from '@/lib/scroll';
import useReducedMotion from '@/lib/useReducedMotion';
import {
  IconCert,
  IconGithub,
  IconGrid,
  IconHome,
  IconLinkedin,
  IconMail,
  IconSpark,
  IconUser,
} from '@/components/layout/Icons';

// WebGL + post-processing: client only.
const TargetCursor = dynamic(() => import('@/components/reactbits/TargetCursor'), { ssr: false });

const ITEM_BASE = '!bg-surface !rounded-none hard-shadow-sm cursor-target';
const ITEM_IDLE = `${ITEM_BASE} !border-edge text-fg`;
const ITEM_ACTIVE = `${ITEM_BASE} !border-accent text-accent`;

/** page order, so the dock reads top-to-bottom the way the page does */
const SECTIONS = [
  { id: 'home', label: 'Home', Icon: IconHome },
  { id: 'work', label: 'Work', Icon: IconGrid },
  { id: 'about', label: 'About', Icon: IconUser },
  { id: 'craft', label: 'Craft', Icon: IconSpark },
  { id: 'certs', label: 'Certs', Icon: IconCert },
  { id: 'contact', label: 'Contact', Icon: IconMail },
] as const;

/** a full-length dock is wider than a phone; these five earn the space. Named
 *  rather than sliced, so adding a section cannot silently push Contact off. */
const NARROW_DOCK: string[] = ['Home', 'Work', 'About', 'Craft', 'Contact'];

export default function SiteChrome() {
  const { theme } = useTheme();
  const reduced = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);
  const [isNarrow, setIsNarrow] = useState(false);
  const [activeId, setActiveId] = useState<string>('home');

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 900px) and (pointer: fine)');
    const narrow = window.matchMedia('(max-width: 639px)');
    const sync = () => {
      setIsDesktop(desktop.matches);
      setIsNarrow(narrow.matches);
    };
    sync();
    desktop.addEventListener('change', sync);
    narrow.addEventListener('change', sync);
    return () => {
      desktop.removeEventListener('change', sync);
      narrow.removeEventListener('change', sync);
    };
  }, []);

  // Nothing on a page this long said where you were — three navigations, no
  // current state on any of them. Highlight the section crossing the middle of
  // the viewport.
  useEffect(() => {
    const els = SECTIONS.map(s => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (!els.length) return;
    const io = new IntersectionObserver(
      entries => {
        const hit = entries.find(e => e.isIntersecting);
        if (hit) setActiveId(hit.target.id);
      },
      // a thin band across the middle: whatever crosses it is what you're reading
      { rootMargin: '-45% 0px -45% 0px' }
    );
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  // ScrollStack owns a window-level Lenis instance; drive ScrollTrigger from the
  // same ticker so scrubbed text (ScrollFloat) stays locked to the smooth scroll.
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const update = () => ScrollTrigger.update();
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(update);
    };
  }, []);

  // 'Top' used to sit here as a ninth item calling scrollToTop() — the same
  // thing 'Home' already does, one row above it.
  const allItems = [
    ...SECTIONS.filter(s => s.id !== 'certs' || certifications.length > 0).map(s => ({
      icon: <s.Icon className="h-5 w-5" />,
      label: s.label,
      onClick: () => (s.id === 'home' ? scrollToTop() : scrollToId(`#${s.id}`)),
      className: activeId === s.id ? ITEM_ACTIVE : ITEM_IDLE,
      active: activeId === s.id,
    })),
    {
      icon: <IconGithub className="h-5 w-5" />,
      label: 'GitHub',
      onClick: () => window.open(socials[0].link, '_blank', 'noopener'),
      className: ITEM_IDLE,
    },
    {
      icon: <IconLinkedin className="h-5 w-5" />,
      label: 'LinkedIn',
      onClick: () => window.open(socials[1].link, '_blank', 'noopener'),
      className: ITEM_IDLE,
    },
  ];

  const dockItems = isNarrow ? allItems.filter(i => NARROW_DOCK.includes(i.label)) : allItems;

  return (
    <>
      {/* hides the system cursor, so never render it under reduced motion */}
      {isDesktop && !reduced && (
        <TargetCursor
          targetSelector=".cursor-target"
          spinDuration={2.4}
          hideDefaultCursor
          parallaxOn
          cursorColor={theme === 'dark' ? '#22d3ee' : '#0e0e0c'}
          cursorColorOnTarget="#ff5a1f"
        />
      )}

      {/* React Bits StaggeredMenu — doubles as the site header */}
      <div className="pointer-events-none fixed inset-0 z-50">
        <StaggeredMenu
          position="right"
          isFixed
          items={navItems}
          socialItems={allProfiles}
          displaySocials
          displayItemNumbering
          logoUrl={theme === 'dark' ? '/logo.svg' : '/logo-light.svg'}
          menuButtonColor={theme === 'dark' ? '#eef2f7' : '#0e0e0c'}
          openMenuButtonColor="#0e0e0c"
          accentColor="#2e5dd6"
          colors={['#2e5dd6', '#22d3ee']}
          changeMenuColorOnOpen
          closeOnClickAway
        />
      </div>

      {/* The one theme control: bottom-left on desktop, above the dock on phones */}
      <div className="theme-dock fixed bottom-24 right-3 z-40 inline-flex items-center gap-3 border-2 border-edge bg-surface px-2 py-1.5 hard-shadow-sm sm:bottom-4 sm:left-4 sm:right-auto sm:px-3 sm:py-2">
        <span className="eyebrow hidden text-muted md:inline">Display</span>
        <DayNightSwitch />
      </div>

      {/* React Bits Dock */}
      <div className="pointer-events-none fixed inset-x-0 bottom-2 z-40 flex justify-center">
        <div className="pointer-events-auto relative">
          <Dock
            items={dockItems}
            className="!border-edge !rounded-none bg-surface/85 backdrop-blur-md hard-shadow-sm !gap-2.5 sm:!gap-4"
            panelHeight={isNarrow ? 58 : 66}
            baseItemSize={isNarrow ? 38 : 44}
            magnification={isNarrow ? 52 : 64}
            distance={150}
            dockHeight={140}
          />
        </div>
      </div>

      <span className="sr-only">{profile.name} — portfolio</span>
    </>
  );
}
