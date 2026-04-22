'use client';

import { useEffect } from 'react';

/**
 * Watches all [data-theme] sections and mirrors the currently-active
 * theme to html[data-header-theme], so the fixed Header can invert its
 * text/logo/border colour against whatever section is behind it.
 *
 * Mechanism:
 *  - A 1-line detection band sits just below the Header (sentinel).
 *  - IntersectionObserver fires when the top of any [data-theme] section
 *    crosses that band — not every scroll frame, so it's cheap.
 *  - We pick the section closest to the top-of-viewport and write its
 *    theme to html[data-header-theme].
 */
export default function ThemeObserver() {
  useEffect(() => {
    const sections =
      document.querySelectorAll<HTMLElement>('[data-theme]');
    if (sections.length === 0) return;

    // Header height — keep in sync with Header padding/height
    const HEADER = 72;

    const pickActive = () => {
      // Fallback: scan in case IO missed an event (Lenis + transform wrappers)
      let best: HTMLElement | null = null;
      let bestTop = -Infinity;
      sections.forEach((s) => {
        const r = s.getBoundingClientRect();
        if (r.top <= HEADER + 4 && r.top > bestTop) {
          bestTop = r.top;
          best = s;
        }
      });
      if (best) {
        const theme = (best as HTMLElement).dataset.theme ?? 'light';
        document.documentElement.dataset.headerTheme = theme;
      }
    };

    const io = new IntersectionObserver(
      () => {
        // On any intersection change, recompute active section deterministically
        pickActive();
      },
      {
        rootMargin: `-${HEADER}px 0px -85% 0px`,
        threshold: [0, 1],
      }
    );
    sections.forEach((s) => io.observe(s));

    // Initial state
    pickActive();

    // Re-pick on scroll as a safety net (Lenis smooth scrolling can
    // occasionally bypass IO fire points). Throttled via rAF.
    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        pickActive();
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return null;
}
