'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import StaggeredMenu from '@/components/reactbits/StaggeredMenu';
import Dock from '@/components/reactbits/Dock';
import DayNightSwitch from '@/components/ui/DayNightSwitch';
import { useTheme } from '@/components/theme/ThemeProvider';
import { allProfiles, navItems, socials, profile } from '@/data/site';
import { scrollToId, scrollToTop } from '@/lib/scroll';
import useReducedMotion from '@/lib/useReducedMotion';
import {
  IconArrowUp,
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

const ITEM_CLASS = '!bg-surface !border-edge !rounded-none hard-shadow-sm text-fg cursor-target';

export default function SiteChrome() {
  const { theme } = useTheme();
  const reduced = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);
  const [isNarrow, setIsNarrow] = useState(false);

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

  const allItems = [
    { icon: <IconHome className="h-5 w-5" />, label: 'Home', onClick: () => scrollToTop(), className: ITEM_CLASS },
    { icon: <IconGrid className="h-5 w-5" />, label: 'Work', onClick: () => scrollToId('#work'), className: ITEM_CLASS },
    { icon: <IconUser className="h-5 w-5" />, label: 'About', onClick: () => scrollToId('#about'), className: ITEM_CLASS },
    { icon: <IconSpark className="h-5 w-5" />, label: 'Craft', onClick: () => scrollToId('#craft'), className: ITEM_CLASS },
    { icon: <IconMail className="h-5 w-5" />, label: 'Contact', onClick: () => scrollToId('#contact'), className: ITEM_CLASS },
    {
      icon: <IconGithub className="h-5 w-5" />,
      label: 'GitHub',
      onClick: () => window.open(socials[0].link, '_blank', 'noopener'),
      className: ITEM_CLASS,
    },
    {
      icon: <IconLinkedin className="h-5 w-5" />,
      label: 'LinkedIn',
      onClick: () => window.open(socials[1].link, '_blank', 'noopener'),
      className: ITEM_CLASS,
    },
    { icon: <IconArrowUp className="h-5 w-5" />, label: 'Top', onClick: () => scrollToTop(), className: ITEM_CLASS },
  ];

  // an 8-item dock is wider than a phone; drop the extras there
  const dockItems = isNarrow ? allItems.slice(0, 5) : allItems;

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
          menuButtonColor={theme === 'dark' ? '#fbf8f1' : '#0e0e0c'}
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
