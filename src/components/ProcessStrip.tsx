'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

type Step = { n: string; title: string; body: string };

type Props = {
  steps: Step[];
};

/**
 * Pinned horizontal-scroll section. Each step is a slide at 80vw,
 * displayed edge-to-edge as scroll progresses through the pinned section.
 * Mobile: falls back to a vertical stack.
 */
export default function ProcessStrip({ steps }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  });
  // horizontal travel: move from 0 to -((n-1) * slideWidth)
  // total = slideWidth * n, visible = 100vw, pan = total - 100vw
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    [`0%`, `-${(steps.length - 1) * 100}%`]
  );

  return (
    <>
      {/* Mobile: vertical stack */}
      <div className="md:hidden container-x flex flex-col gap-12 pb-16">
        {steps.map((s) => (
          <div key={s.n} className="flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <span
                className="type-micro tabular"
                style={{ color: 'var(--fg-subtle)' }}
              >
                {s.n}
              </span>
              <div
                className="h-px flex-1"
                style={{ background: 'var(--line-hairline)' }}
              />
            </div>
            <h3 className="type-h2">{s.title}</h3>
            <p
              className="type-body"
              style={{ color: 'var(--fg-muted)' }}
            >
              {s.body}
            </p>
          </div>
        ))}
      </div>

      {/* Desktop: pinned horizontal scroll */}
      <div
        ref={ref}
        className="hidden md:block relative"
        style={{ height: `${steps.length * 100}vh` }}
      >
        <div className="sticky top-0 h-screen flex items-center overflow-hidden">
          <motion.div
            style={{ x }}
            className="flex"
          >
            {steps.map((s, i) => (
              <div
                key={s.n}
                className="w-screen shrink-0 flex items-center"
              >
                <div className="container-x grid-12 gap-y-8 items-end">
                  <div className="col-span-5">
                    <span
                      className="type-micro tabular"
                      style={{ color: 'var(--fg-subtle)' }}
                    >
                      {s.n} / {String(steps.length).padStart(2, '0')}
                    </span>
                    <h3 className="type-display-l mt-6">{s.title}</h3>
                  </div>

                  <div className="col-span-5 col-start-7">
                    <p
                      className="type-body-l"
                      style={{ color: 'var(--fg-muted)' }}
                    >
                      {s.body}
                    </p>

                    {/* visual rail indicating progress */}
                    <div
                      className="mt-10 flex items-center gap-3 tabular type-micro"
                      style={{ color: 'var(--fg-subtle)' }}
                    >
                      <span>01</span>
                      <div
                        className="h-px flex-1 relative"
                        style={{ background: 'var(--line-hairline)' }}
                      >
                        <div
                          className="absolute inset-y-0 left-0 h-px"
                          style={{
                            background: 'var(--fg-base)',
                            width: `${((i + 1) / steps.length) * 100}%`,
                            transition: 'width 400ms cubic-bezier(0.22,1,0.36,1)',
                          }}
                        />
                      </div>
                      <span>{String(steps.length).padStart(2, '0')}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </>
  );
}
