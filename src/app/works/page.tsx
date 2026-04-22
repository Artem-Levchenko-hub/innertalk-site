import WorksGrid from '@/components/WorksGrid';
import CTABand from '@/components/CTABand';
import Eyebrow from '@/components/Eyebrow';
import Reveal from '@/components/Reveal';
import { listWorks } from '@/lib/storage';
import { worksIndex } from '@/lib/copy';

export const metadata = {
  title: 'Работы',
  description: 'Избранные проекты студии Innertalk.',
};
export const dynamic = 'force-dynamic';

export default async function WorksPage() {
  const works = await listWorks({ publishedOnly: true });

  return (
    <>
      {/* Header (light) */}
      <section
        data-theme="light"
        className="relative pt-36 md:pt-44 pb-16 md:pb-24"
      >
        <div className="container-x">
          <Reveal>
            <Eyebrow>{worksIndex.eyebrow}</Eyebrow>
          </Reveal>
          <div className="grid-12 mt-6 md:mt-10 items-end gap-y-8">
            <Reveal delay={0.1} className="col-span-12 md:col-span-8">
              <h1 className="type-display-xxl">{worksIndex.title}</h1>
            </Reveal>
            <Reveal delay={0.2} className="col-span-12 md:col-span-4 md:pl-8">
              <p
                className="type-body-l"
                style={{ color: 'var(--fg-muted)' }}
              >
                {worksIndex.sub}
              </p>
              <div
                className="mt-6 type-micro tabular flex items-center gap-3"
                style={{ color: 'var(--fg-subtle)' }}
              >
                <span>{String(works.length).padStart(2, '0')}</span>
                <span
                  className="h-px flex-1"
                  style={{ background: 'var(--line-hairline)' }}
                />
                <span>ПРОЕКТОВ</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Grid (light) */}
      <section data-theme="light" className="relative pb-24 md:pb-40">
        <div className="container-x">
          <WorksGrid works={works} variant="index" withFilter />
        </div>
      </section>

      {/* CTA (dark) */}
      <CTABand
        eyebrowLabel="НАЧАТЬ"
        title1="Вдохновились?"
        title2="Напишите нам."
        buttonLabel="Обсудить проект"
        buttonHref="/contact"
        theme="dark"
      />
    </>
  );
}
