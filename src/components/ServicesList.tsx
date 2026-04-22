'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { services } from '@/lib/services';
import { EASE_OUT_EXPO } from '@/lib/motion';

/**
 * Editorial numbered list of services — home page version.
 * Quieter than 6 image cards. Rows lift subtly on hover.
 */
export default function ServicesList() {
  return (
    <ul
      className="flex flex-col"
      style={{ borderTop: '1px solid var(--line-hairline)' }}
    >
      {services.map((s, i) => (
        <motion.li
          key={s.slug}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{
            duration: 0.7,
            delay: Math.min(i * 0.06, 0.35),
            ease: EASE_OUT_EXPO,
          }}
          style={{ borderBottom: '1px solid var(--line-hairline)' }}
          className="group"
        >
          <Link
            href={`/services#${s.slug}`}
            className="block py-6 md:py-8"
          >
            <div className="grid grid-cols-12 gap-4 md:gap-8 items-baseline">
              <span
                className="col-span-2 md:col-span-1 type-micro tabular"
                style={{ color: 'var(--fg-subtle)' }}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="col-span-10 md:col-span-4 type-h2 transition-transform duration-500 ease-out-expo group-hover:translate-x-1">
                {s.title}
              </h3>
              <p
                className="col-span-12 md:col-span-6 type-body md:pr-8"
                style={{ color: 'var(--fg-muted)' }}
              >
                {s.subtitle}
              </p>
              <span
                aria-hidden
                className="hidden md:flex col-span-1 justify-end type-h3 transition-transform duration-500 ease-out-expo group-hover:translate-x-1"
                style={{ color: 'var(--fg-muted)' }}
              >
                →
              </span>
            </div>
          </Link>
        </motion.li>
      ))}
    </ul>
  );
}
