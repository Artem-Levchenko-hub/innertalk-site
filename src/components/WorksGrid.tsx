'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import type { Work } from '@/lib/storage';
import { useMemo, useState } from 'react';
import { EASE_OUT_EXPO } from '@/lib/motion';
import { worksIndex } from '@/lib/copy';

type Props = {
  works: Work[];
  /** variant controls the grid rhythm:
   *  - home: asymmetric (8-4, 6-6, 8-4, ...)
   *  - index: editorial mixed (12-col, varied spans + aspects)
   */
  variant?: 'home' | 'index';
  withFilter?: boolean;
};

/** Returns [colSpan, aspectClass] based on position + variant. */
function rhythm(i: number, variant: 'home' | 'index') {
  if (variant === 'home') {
    // 8-4 · 4-4-4 · 6-6 … repeating
    const pattern = [
      [8, 'aspect-[16/10]'],
      [4, 'aspect-[4/5]'],
      [4, 'aspect-[4/5]'],
      [4, 'aspect-[4/5]'],
      [4, 'aspect-[4/5]'],
      [6, 'aspect-[3/2]'],
      [6, 'aspect-[3/2]'],
    ] as const;
    return pattern[i % pattern.length];
  }
  // index: more variety
  const pattern = [
    [8, 'aspect-[16/10]'],
    [4, 'aspect-[4/5]'],
    [6, 'aspect-[3/2]'],
    [6, 'aspect-[3/2]'],
    [4, 'aspect-[4/5]'],
    [8, 'aspect-[16/10]'],
    [12, 'aspect-[21/9]'],
    [6, 'aspect-[4/5]'],
    [6, 'aspect-[4/5]'],
  ] as const;
  return pattern[i % pattern.length];
}

export default function WorksGrid({
  works,
  variant = 'home',
  withFilter = false,
}: Props) {
  const categories = useMemo(
    () => Array.from(new Set(works.map((w) => w.category).filter(Boolean))),
    [works]
  );
  const [active, setActive] = useState<string>('all');
  const filtered = active === 'all' ? works : works.filter((w) => w.category === active);

  if (works.length === 0) {
    return (
      <div
        className="py-24 text-center"
        style={{ color: 'var(--fg-muted)' }}
      >
        <p className="type-body-l">{worksIndex.empty}</p>
      </div>
    );
  }

  return (
    <>
      {withFilter && categories.length > 0 && (
        <div className="mb-12 md:mb-16 flex flex-wrap items-center gap-2">
          <FilterPill
            active={active === 'all'}
            onClick={() => setActive('all')}
          >
            {worksIndex.filterAll}
          </FilterPill>
          {categories.map((c) => (
            <FilterPill
              key={c}
              active={active === c}
              onClick={() => setActive(c)}
            >
              {c.toUpperCase()}
            </FilterPill>
          ))}
        </div>
      )}

      <div className="grid grid-cols-12 gap-6 md:gap-8">
        {filtered.map((w, i) => {
          const [span, aspect] = rhythm(i, variant);
          return (
            <motion.article
              key={w.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{
                duration: 0.9,
                delay: Math.min(i * 0.04, 0.25),
                ease: EASE_OUT_EXPO,
              }}
              className={`col-span-12 md:col-span-${span}`}
            >
              <Link href={`/works/${w.slug}`} className="group block">
                <div
                  className={`relative ${aspect} overflow-hidden rounded-lg`}
                  style={{ background: 'var(--bg-sunken)' }}
                >
                  {w.coverUrl ? (
                    <Image
                      src={w.coverUrl}
                      alt={w.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 66vw"
                      priority={i < 2}
                      className="object-cover transition-[transform,filter] duration-[900ms] ease-out-expo group-hover:scale-[1.02] group-hover:brightness-[1.04]"
                    />
                  ) : (
                    <div
                      className="absolute inset-0 flex items-center justify-center type-micro"
                      style={{ color: 'var(--fg-subtle)' }}
                    >
                      NO COVER
                    </div>
                  )}

                  {/* Hairline border draw-in on hover */}
                  <div
                    aria-hidden
                    className="absolute inset-0 rounded-lg pointer-events-none transition-all duration-500 ease-out-expo opacity-0 group-hover:opacity-100"
                    style={{
                      boxShadow: '0 0 0 1px var(--accent)',
                    }}
                  />
                </div>

                <div className="mt-5 md:mt-6 grid grid-cols-12 gap-4 items-baseline">
                  <div
                    className="col-span-8 type-micro"
                    style={{ color: 'var(--fg-subtle)' }}
                  >
                    {(w.category || '—').toUpperCase()}
                  </div>
                  <div
                    className="col-span-4 type-micro tabular text-right"
                    style={{ color: 'var(--fg-subtle)' }}
                  >
                    {new Date(w.createdAt).getFullYear()}
                  </div>
                  <h3 className="col-span-12 type-h3 mt-2 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5">
                    {w.title}
                  </h3>
                  {w.excerpt && (
                    <p
                      className="col-span-12 type-body mt-1 line-clamp-2"
                      style={{ color: 'var(--fg-muted)' }}
                    >
                      {w.excerpt}
                    </p>
                  )}
                </div>
              </Link>
            </motion.article>
          );
        })}
      </div>
    </>
  );
}

function FilterPill({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className="type-eyebrow px-4 py-2 rounded-full transition-all duration-300 ease-out-expo"
      style={{
        background: active ? 'var(--accent)' : 'transparent',
        color: active ? 'var(--bg-base)' : 'var(--fg-muted)',
        border: active ? '1px solid var(--accent)' : '1px solid var(--line-hairline)',
      }}
    >
      {children}
    </button>
  );
}
