import Hero from '@/components/Hero';
import ServicesList from '@/components/ServicesList';
import WorksGrid from '@/components/WorksGrid';
import CTABand from '@/components/CTABand';
import Reveal from '@/components/Reveal';
import Eyebrow from '@/components/Eyebrow';
import Link from 'next/link';
import { listWorks } from '@/lib/storage';
import { home } from '@/lib/copy';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const works = (await listWorks({ publishedOnly: true })).slice(0, 6);

  return (
    <>
      <Hero />

      {/* Manifesto (light) */}
      <section
        data-theme="light"
        className="relative py-24 md:py-32 lg:py-40"
        style={{ borderTop: '1px solid var(--line-hairline)' }}
      >
        <div className="container-x">
          <div className="mb-14 md:mb-20">
            <Eyebrow number="01">МАНИФЕСТ</Eyebrow>
          </div>
          <div className="grid-12">
            <div className="col-span-12 md:col-span-10 md:col-start-2">
              {home.manifesto.lines.map((line, i) => (
                <Reveal key={i} delay={i * 0.12}>
                  <p className="type-display-l" style={{ color: i === 2 ? 'var(--fg-base)' : 'var(--fg-muted)' }}>
                    {line}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services (dark) */}
      <section
        data-theme="dark"
        className="relative py-24 md:py-32 lg:py-40"
      >
        <div className="container-x">
          <div className="mb-14 md:mb-20 grid-12 items-end gap-y-6">
            <div className="col-span-12 md:col-span-8">
              <Eyebrow number="02">ДИСЦИПЛИНЫ</Eyebrow>
              <h2 className="type-display-l mt-6">
                <span className="block">{home.services.title}</span>
                <span
                  className="block"
                  style={{ color: 'var(--fg-muted)' }}
                >
                  {home.services.titleAccent}
                </span>
              </h2>
            </div>
            <div className="col-span-12 md:col-span-4 md:justify-self-end">
              <Link
                href="/services"
                className="type-eyebrow inline-flex items-center gap-3"
                style={{ color: 'var(--fg-base)' }}
              >
                {home.services.cta.toUpperCase()}
                <span
                  aria-hidden
                  className="h-px w-8"
                  style={{ background: 'var(--fg-base)' }}
                />
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
          <ServicesList />
        </div>
      </section>

      {/* Selected works (dark) */}
      <section
        data-theme="dark"
        className="relative py-24 md:py-32 lg:py-40"
        style={{ borderTop: '1px solid var(--line-hairline)' }}
      >
        <div className="container-x">
          <div className="mb-14 md:mb-20 grid-12 items-end gap-y-6">
            <div className="col-span-12 md:col-span-8">
              <Eyebrow number="03">ИЗБРАННЫЕ ПРОЕКТЫ</Eyebrow>
              <h2 className="type-display-l mt-6">
                <span className="block">{home.works.title}</span>
                <span
                  className="block"
                  style={{ color: 'var(--fg-muted)' }}
                >
                  {home.works.titleAccent}
                </span>
              </h2>
            </div>
            <div className="col-span-12 md:col-span-4 md:justify-self-end">
              <Link
                href="/works"
                className="type-eyebrow inline-flex items-center gap-3"
                style={{ color: 'var(--fg-base)' }}
              >
                {home.works.cta.toUpperCase()}
                <span
                  aria-hidden
                  className="h-px w-8"
                  style={{ background: 'var(--fg-base)' }}
                />
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
          <WorksGrid works={works} variant="home" />
        </div>
      </section>

      {/* Stats (light) */}
      <section
        data-theme="light"
        className="relative py-24 md:py-32 lg:py-40"
      >
        <div className="container-x">
          <div className="mb-14 md:mb-20">
            <Eyebrow number="04">СТУДИЯ В ЧИСЛАХ</Eyebrow>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-12 md:gap-6">
            {home.stats.items.map((s, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div
                  className="flex flex-col gap-3"
                  style={{
                    borderTop: '1px solid var(--line-hairline)',
                    paddingTop: '1.5rem',
                  }}
                >
                  <div className="type-display-l tabular">{s.k}</div>
                  <div
                    className="type-micro"
                    style={{ color: 'var(--fg-subtle)' }}
                  >
                    {s.v.toUpperCase()}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA (dark) */}
      <CTABand
        eyebrowNumber="05"
        eyebrowLabel="НАЧАТЬ"
        title1={home.cta.title1}
        title2={home.cta.title2}
        buttonLabel={home.cta.button}
        buttonHref="/contact"
        theme="dark"
      />
    </>
  );
}
