import Link from 'next/link';
import Reveal from '@/components/Reveal';
import Eyebrow from '@/components/Eyebrow';
import CTABand from '@/components/CTABand';
import { about } from '@/lib/copy';

export const metadata = {
  title: 'Студия',
  description: 'Небольшая редакция. Большой диапазон задач.',
};

export default function AboutPage() {
  return (
    <>
      {/* Intro (light) */}
      <section
        data-theme="light"
        className="relative pt-36 md:pt-44 pb-24 md:pb-32"
      >
        <div className="container-x">
          <Reveal>
            <Eyebrow>{about.eyebrow}</Eyebrow>
          </Reveal>
          <div className="grid-12 mt-6 md:mt-10 items-end gap-y-10">
            <Reveal delay={0.1} className="col-span-12 md:col-span-9">
              <h1 className="type-display-xxl">
                <span className="block">{about.title1}</span>
                <span className="block" style={{ color: 'var(--fg-muted)' }}>
                  {about.title2}
                </span>
              </h1>
            </Reveal>
            <Reveal delay={0.2} className="col-span-12 md:col-span-3 md:pl-8">
              <p
                className="type-body-l"
                style={{ color: 'var(--fg-muted)' }}
              >
                {about.sub}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Values (light) — 2x2 editorial */}
      <section
        data-theme="light"
        className="relative pb-24 md:pb-32 lg:pb-40"
      >
        <div className="container-x">
          <div className="mb-14 md:mb-20">
            <Eyebrow number={about.values.eyebrow.split(' / ')[0]}>
              {about.values.eyebrow.split(' / ')[1]}
            </Eyebrow>
          </div>
          <div
            className="grid grid-cols-1 md:grid-cols-2"
            style={{ borderTop: '1px solid var(--line-hairline)' }}
          >
            {about.values.items.map((v, i) => (
              <Reveal
                key={i}
                delay={i * 0.08}
                className="relative p-8 md:p-12"
              >
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    borderBottom: '1px solid var(--line-hairline)',
                    borderRight:
                      i % 2 === 0
                        ? '1px solid var(--line-hairline)'
                        : 'none',
                  }}
                />
                <div className="relative flex flex-col gap-5">
                  <span
                    className="type-micro tabular"
                    style={{ color: 'var(--fg-subtle)' }}
                  >
                    {v.n}
                  </span>
                  <h3 className="type-h1">{v.title}</h3>
                  <p
                    className="type-body-l"
                    style={{ color: 'var(--fg-muted)' }}
                  >
                    {v.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Principles (dark) — big editorial stack */}
      <section
        data-theme="dark"
        className="relative py-24 md:py-32 lg:py-40"
      >
        <div className="container-x">
          <div className="mb-14 md:mb-20">
            <Eyebrow number={about.principles.eyebrow.split(' / ')[0]}>
              {about.principles.eyebrow.split(' / ')[1]}
            </Eyebrow>
          </div>
          <ul
            className="flex flex-col"
            style={{ borderTop: '1px solid var(--line-hairline)' }}
          >
            {about.principles.items.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <li
                  className="grid grid-cols-12 gap-4 md:gap-8 items-baseline py-8 md:py-10"
                  style={{ borderBottom: '1px solid var(--line-hairline)' }}
                >
                  <span
                    className="col-span-2 md:col-span-1 type-micro tabular"
                    style={{ color: 'var(--fg-subtle)' }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="col-span-10 md:col-span-11 type-display-l">
                    {p}
                  </span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA (dark) */}
      <CTABand
        eyebrowLabel="НАЧАТЬ"
        title1="Расскажите о задаче."
        title2="Начнём с разговора."
        buttonLabel="Написать"
        buttonHref="/contact"
        theme="dark"
      />
    </>
  );
}
