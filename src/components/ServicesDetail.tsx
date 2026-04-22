'use client';

import { motion } from 'framer-motion';
import { services } from '@/lib/services';
import { EASE_OUT_EXPO } from '@/lib/motion';

/**
 * Expanded services list for /services page.
 * Each service = full row with left title + right description + deliverables.
 * Between services: hairline with centered END / BEGIN transition label.
 */
export default function ServicesDetail() {
  return (
    <div>
      {services.map((s, i) => {
        const num = String(i + 1).padStart(2, '0');
        const nextNum = String(i + 2).padStart(2, '0');
        const isLast = i === services.length - 1;
        return (
          <motion.section
            id={s.slug}
            key={s.slug}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
            className="py-16 md:py-24"
            style={{ borderTop: i === 0 ? '1px solid var(--line-hairline)' : 'none' }}
          >
            <div className="grid-12 gap-y-8">
              {/* left: number + title */}
              <div className="col-span-12 md:col-span-5">
                <div
                  className="type-micro tabular mb-4"
                  style={{ color: 'var(--fg-subtle)' }}
                >
                  № {num}
                </div>
                <h2 className="type-h1">{s.title}</h2>
                <p
                  className="type-body-l mt-4"
                  style={{ color: 'var(--fg-muted)' }}
                >
                  {s.subtitle}
                </p>
              </div>

              {/* right: description + deliverables */}
              <div className="col-span-12 md:col-span-7 md:pl-8 flex flex-col gap-8">
                <p className="type-body-l">{s.description}</p>
                <ul>
                  {s.deliverables.map((d, di) => (
                    <li
                      key={d}
                      className="flex items-center justify-between py-3 gap-4"
                      style={{
                        borderTop:
                          di === 0 ? '1px solid var(--line-hairline)' : 'none',
                        borderBottom: '1px solid var(--line-hairline)',
                      }}
                    >
                      <span className="type-body">{d}</span>
                      <span
                        className="type-micro tabular"
                        style={{ color: 'var(--fg-subtle)' }}
                      >
                        {String(di + 1).padStart(2, '0')}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {!isLast && (
              <div className="mt-16 md:mt-24 flex items-center gap-4">
                <div
                  className="h-px flex-1"
                  style={{ background: 'var(--line-hairline)' }}
                />
                <span
                  className="type-micro tabular shrink-0"
                  style={{ color: 'var(--fg-subtle)' }}
                >
                  {num} — END · {nextNum} — BEGIN
                </span>
                <div
                  className="h-px flex-1"
                  style={{ background: 'var(--line-hairline)' }}
                />
              </div>
            )}
          </motion.section>
        );
      })}
    </div>
  );
}
