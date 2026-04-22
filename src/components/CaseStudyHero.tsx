'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';

type Props = {
  coverUrl?: string;
  title: string;
  category?: string;
  year: number;
};

/**
 * Pinned scroll-scrub hero for the case-study page.
 * Image stays pinned ~1 viewport while scrubbing:
 *  - scale 1.08 → 1.0 (subtle zoom-out)
 *  - image translates down slightly (parallax)
 *  - title fades in over the bottom half with mix-blend-difference for legibility
 */
export default function CaseStudyHero({ coverUrl, title, category, year }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1.08, 1]);
  const translateY = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);
  const titleOpacity = useTransform(scrollYProgress, [0.25, 0.85], [0, 1]);
  const titleY = useTransform(scrollYProgress, [0.25, 0.85], [60, 0]);

  if (!coverUrl) return null;

  return (
    <section
      data-theme="light"
      ref={ref}
      className="relative"
      style={{ height: '160vh' }}
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.div
          style={{ scale, y: translateY }}
          className="absolute inset-0"
        >
          <Image
            src={coverUrl}
            alt={title}
            fill
            sizes="100vw"
            priority
            className="object-cover"
          />
        </motion.div>

        {/* Subtle dark gradient at bottom for title legibility */}
        <div
          className="absolute inset-x-0 bottom-0 h-1/2 pointer-events-none"
          style={{
            background:
              'linear-gradient(to top, rgba(0,0,0,0.45), rgba(0,0,0,0))',
          }}
        />

        <div className="relative h-full flex flex-col justify-between py-16 md:py-24">
          <div className="container-x flex items-center justify-between">
            <span
              className="type-micro tabular"
              style={{ color: '#ffffff', mixBlendMode: 'difference' }}
            >
              {category ? `${category.toUpperCase()} · ${year}` : `CASE · ${year}`}
            </span>
            <span
              className="type-micro tabular"
              style={{ color: '#ffffff', mixBlendMode: 'difference' }}
            >
              SCROLL ↓
            </span>
          </div>

          <div className="container-x">
            <motion.h1
              style={{ opacity: titleOpacity, y: titleY }}
              className="type-display-xxl"
            >
              <span
                className="inline-block"
                style={{ color: '#ffffff' }}
              >
                {title}
              </span>
            </motion.h1>
          </div>
        </div>
      </div>
    </section>
  );
}
