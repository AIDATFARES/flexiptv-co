'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** F mark with a play triangle (same drawing as public/brand/flexiptv-mark.svg). */
export function LogoMark({ size = 42 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="mi-logo__mark">
      <rect width="64" height="64" rx="12" fill="#d8663c" />
      <path d="M17 13h30v9H27v6h12v9H27v14h-10z" fill="#161a12" />
      <path d="M40 36l10 6-10 6z" fill="#eee9dc" />
    </svg>
  );
}

/** FlexIPTV logo → homepage (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="mi-logo" aria-label="FlexIPTV — home" onClick={onClick}>
      <LogoMark />
      <span className="mi-logo__text">
        <span className="mi-logo__name">Flex</span>
        <span className="mi-logo__sub">IPTV</span>
      </span>
    </Link>
  );
}
