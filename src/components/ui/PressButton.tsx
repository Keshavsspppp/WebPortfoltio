'use client';

import React from 'react';

/**
 * Uiverse — "new-kangaroo-72" by uiverse-astronaut.
 * https://uiverse.io/uiverse-astronaut/new-kangaroo-72
 *
 * Markup kept 1:1 with the original; wrapped so it can render as a
 * <button> or an <a>, with the extra colour/size modifiers from globals.css.
 */

type Variant = 'cobalt' | 'accent' | 'vermillion' | 'ink';

type CommonProps = {
  children: React.ReactNode;
  hudKey?: string;
  caret?: string;
  variant?: Variant;
  size?: 'md' | 'sm';
  className?: string;
};

const variantClass: Record<Variant, string> = {
  cobalt: '',
  accent: 'ow-press-btn--accent',
  vermillion: 'ow-press-btn--vermillion',
  ink: 'ow-press-btn--ink',
};

function buildClass({ variant = 'cobalt', size = 'md', className = '' }: CommonProps) {
  return [
    'ow-press-btn',
    variantClass[variant],
    size === 'sm' ? 'ow-press-btn--sm' : '',
    'cursor-target',
    className,
  ]
    .filter(Boolean)
    .join(' ');
}

function Inner({ children, hudKey = 'A', caret = '▸' }: CommonProps) {
  return (
    <>
      {hudKey ? (
        <span className="ow-press-btn__hud" aria-hidden="true">
          {hudKey}
        </span>
      ) : null}
      <span className="ow-press-btn__label">{children}</span>
      {caret ? (
        <span className="ow-press-btn__caret" aria-hidden="true">
          {caret}
        </span>
      ) : null}
    </>
  );
}

export type PressButtonProps = CommonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'>;

export function PressButton({
  children,
  hudKey,
  caret,
  variant,
  size,
  className,
  ...rest
}: PressButtonProps) {
  return (
    <button type="button" className={buildClass({ children, variant, size, className })} {...rest}>
      <Inner hudKey={hudKey} caret={caret}>
        {children}
      </Inner>
    </button>
  );
}

export type PressLinkProps = CommonProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children'>;

export function PressLink({
  children,
  hudKey,
  caret,
  variant,
  size,
  className,
  ...rest
}: PressLinkProps) {
  return (
    <a className={buildClass({ children, variant, size, className })} {...rest}>
      <Inner hudKey={hudKey} caret={caret}>
        {children}
      </Inner>
    </a>
  );
}

export default PressButton;
