'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Link from 'next/link';
import { home } from '@/lib/copy';
import { EASE_OUT_EXPO } from '@/lib/motion';

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const subOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const rule = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      data-theme="light"
      className="relative min-h-[100svh] flex items-end overflow-hidden pt-36 md:pt-44 pb-16 md:pb-20"
    >
      <div ref={ref} className="container-x w-full">
        {/* Top meta line */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
          className="grid-12 mb-20 md:mb-28"
        >
          <div className="col-span-12 md:col-span-7 flex items-center gap-4">
            <span
              aria-hidden
              className="inline-block h-[7px] w-[7px] rounded-full"
              style={{ background: 'var(--accent)' }}
            />
            <span
              className="type-eyebrow"
              style={{ color: 'var(--fg-muted)' }}
            >
              {home.hero.eyebrow}
            </span>
          </div>
          <div
            className="col-span-12 md:col-span-5 flex items-center gap-3 md:justify-end"
            style={{ color: 'var(--fg-subtle)' }}
          >
            <span className="type-micro">N°01</span>
            <span
              className="h-px flex-1 max-w-24"
              style={{ background: 'var(--line-hairline)' }}
            />
            <span className="type-micro">HERO</span>
          </div>
        </motion.div>

        {/* Main composition */}
        <motion.div style={{ y: titleY }} className="grid-12 items-end">
          {/* Headline block */}
          <div className="col-span-12 md:col-span-8">
            <h1 className="type-display-xxl">
              {[home.hero.title1, home.hero.title2].map((line, i) => (
                <span key={i} className="block overflow-hidden">
                  <motion.span
                    initial={{ y: '100%' }}
                    animate={{ y: 0 }}
                    transition={{
                      duration: 1.1,
                      delay: 0.15 + i * 0.12,
                      ease: EASE_OUT_EXPO,
                    }}
                    className="block"
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>
          </div>

          {/* Right side — sub + coords */}
          <motion.div
            style={{ opacity: subOpacity }}
            className="col-span-12 md:col-span-4 md:pl-8 flex flex-col gap-8 max-w-sm md:ml-auto"
          >
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.7, ease: EASE_OUT_EXPO }}
              className="type-body-l"
              style={{ color: 'var(--fg-muted)' }}
            >
              {home.hero.sub}
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 1, ease: EASE_OUT_EXPO }}
              className="flex flex-col gap-1.5"
            >
              <div
                className="type-micro"
                style={{ color: 'var(--fg-subtle)' }}
              >
                COORDINATES
              </div>
              <div className="type-body tabular">55.751244° N / 37.618423° E</div>
              <div
                className="type-micro"
                style={{ color: 'var(--fg-subtle)' }}
              >
                MSK · UTC+3
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Bottom action row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.1, ease: EASE_OUT_EXPO }}
          className="mt-20 md:mt-28 grid-12 items-end gap-y-8"
        >
          <div className="col-span-12 md:col-span-8 flex flex-wrap items-center gap-8">
            <Link href="/contact" className="btn btn-primary">
              {home.hero.cta} <span aria-hidden>→</span>
            </Link>
            <Link
              href="/works"
              className="type-eyebrow inline-flex items-center gap-3"
              style={{ color: 'var(--fg-base)' }}
            >
              <span>{home.hero.ctaGhost.toUpperCase()}</span>
              <span
                aria-hidden
                className="inline-block h-px w-8"
                style={{ background: 'var(--fg-base)' }}
              />
              <span aria-hidden>↗</span>
            </Link>
          </div>

          <div className="col-span-12 md:col-span-4 md:ml-auto md:text-right">
            <div
              className="type-micro"
              style={{ color: 'var(--fg-subtle)' }}
            >
              SCROLL
            </div>
            <div className="relative mt-2 h-px overflow-hidden" aria-hidden>
              <motion.div
                style={{ scaleX: rule, transformOrigin: 'left' }}
                className="absolute inset-0"
              >
                <div
                  className="h-px w-full"
                  style={{ background: 'var(--fg-base)' }}
                />
              </motion.div>
              <div
                className="absolute inset-0 h-px"
                style={{ background: 'var(--line-hairline)' }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
