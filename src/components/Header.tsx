'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { nav } from '@/lib/copy';
import { EASE_OUT_EXPO } from '@/lib/motion';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
      className={`site-header fixed inset-x-0 top-0 z-50 ${
        scrolled ? 'is-scrolled' : ''
      }`}
    >
      <div className="container-x flex h-16 md:h-[72px] items-center justify-between">
        {/* Wordmark */}
        <Link
          href="/"
          className="group flex items-center gap-3"
          aria-label="Innertalk Studio — на главную"
        >
          <span
            aria-hidden
            className="block h-[7px] w-[7px] rounded-full transition-colors duration-500"
            style={{ background: 'var(--accent)' }}
          />
          <span
            className="font-display text-[15px] font-medium tracking-[-0.01em]"
            style={{ color: 'var(--header-fg)' }}
          >
            Innertalk
            <span style={{ color: 'color-mix(in srgb, var(--header-fg) 55%, transparent)' }}>
              /Studio
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav
          aria-label="Основная навигация"
          className="hidden md:flex items-center gap-9"
        >
          {nav.items.map((n) => {
            const active = pathname === n.href;
            return (
              <Link
                key={n.href}
                href={n.href}
                className="type-eyebrow relative py-2 transition-opacity duration-300"
                style={{
                  color: active ? 'var(--header-fg)' : 'color-mix(in srgb, var(--header-fg) 60%, transparent)',
                }}
              >
                {n.label.toUpperCase()}
                {active && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute -bottom-0.5 left-0 right-0 h-px"
                    style={{ background: 'var(--header-fg)' }}
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <Link
          href={nav.cta.href}
          className="hidden md:inline-flex items-center gap-3 type-eyebrow group"
          style={{ color: 'var(--header-fg)' }}
        >
          <span>{nav.cta.label.toUpperCase()}</span>
          <span
            aria-hidden
            className="inline-block h-px w-8 transition-all duration-500 group-hover:w-12"
            style={{ background: 'var(--header-fg)' }}
          />
          <span aria-hidden>→</span>
        </Link>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 -mr-2"
          aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
            className="md:hidden"
            style={{
              background: 'var(--bg-base)',
              borderBottom: '1px solid var(--line-hairline)',
            }}
          >
            <div className="container-x py-8 flex flex-col gap-5">
              {nav.items.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  className="type-h1 block"
                  style={{ color: 'var(--fg-base)' }}
                >
                  {n.label}
                </Link>
              ))}
              <div
                className="mt-4 pt-6"
                style={{ borderTop: '1px solid var(--line-hairline)' }}
              >
                <Link
                  href={nav.cta.href}
                  className="type-eyebrow inline-flex items-center gap-3"
                >
                  {nav.cta.label.toUpperCase()} <span aria-hidden>→</span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
