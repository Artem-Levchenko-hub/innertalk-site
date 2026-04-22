import { notFound } from 'next/navigation';
import { getWorkBySlug, listWorks } from '@/lib/storage';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Reveal from '@/components/Reveal';
import Eyebrow from '@/components/Eyebrow';
import CaseStudyHero from '@/components/CaseStudyHero';
import CaseStudyGallery from '@/components/CaseStudyGallery';
import CaseStudySpecs from '@/components/CaseStudySpecs';
import RelatedWorks from '@/components/RelatedWorks';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const work = await getWorkBySlug(slug);
  if (!work) return { title: 'Работа не найдена' };
  return {
    title: work.title,
    description: work.excerpt || work.description.slice(0, 160),
    openGraph: work.coverUrl ? { images: [work.coverUrl] } : undefined,
  };
}

export default async function WorkPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const work = await getWorkBySlug(slug);
  if (!work || !work.published) notFound();

  const all = await listWorks({ publishedOnly: true });
  const idx = all.findIndex((w) => w.id === work.id);
  const next = all[(idx + 1) % all.length];
  const related = all.filter((w) => w.id !== work.id).slice(0, 3);

  const year = new Date(work.createdAt).getFullYear();

  const specRows = [
    { label: 'Клиент', value: work.title.split(' — ')[0] ?? 'Innertalk' },
    { label: 'Год', value: String(year) },
    ...(work.category
      ? [{ label: 'Дисциплина', value: work.category }]
      : []),
    ...(work.tags.length > 0
      ? [
          {
            label: 'Стек',
            value: work.tags.join(' · '),
          },
        ]
      : []),
    { label: 'Студия', value: 'Innertalk, Москва' },
  ];

  return (
    <>
      {/* Intro metadata (light) — 80vh of quiet */}
      <section
        data-theme="light"
        className="relative min-h-[80vh] flex flex-col items-center justify-center pt-32 pb-16"
      >
        <div className="container-x flex flex-col items-center gap-6 text-center">
          <Link
            href="/works"
            className="type-eyebrow inline-flex items-center gap-2 self-start md:self-auto"
            style={{ color: 'var(--fg-muted)' }}
          >
            <ArrowLeft size={12} /> ВСЕ РАБОТЫ
          </Link>

          <div className="flex flex-col items-center gap-3 mt-12 md:mt-16">
            <Eyebrow subtle>CASE · {year}</Eyebrow>
            <div
              className="h-px w-16"
              style={{ background: 'var(--line-default)' }}
            />
            <div
              className="type-micro tabular"
              style={{ color: 'var(--fg-subtle)' }}
            >
              {(work.category || 'PROJECT').toUpperCase()}
            </div>
          </div>
        </div>
      </section>

      {/* Hero scroll-scrub */}
      {work.coverUrl && (
        <CaseStudyHero
          coverUrl={work.coverUrl}
          title={work.title}
          category={work.category}
          year={year}
        />
      )}

      {/* Title + description (light) */}
      <section
        data-theme="light"
        className="relative py-24 md:py-32 lg:py-40"
      >
        <div className="container-x">
          <div className="grid-12 gap-y-12 items-start">
            <div className="col-span-12 md:col-span-7">
              <Reveal>
                <h2 className="type-display-l">{work.title}</h2>
              </Reveal>
              {work.tags.length > 0 && (
                <Reveal delay={0.1}>
                  <div className="mt-10 flex flex-wrap gap-2">
                    {work.tags.map((t) => (
                      <span
                        key={t}
                        className="type-micro px-3 py-1.5 rounded-full"
                        style={{
                          border: '1px solid var(--line-hairline)',
                          color: 'var(--fg-muted)',
                        }}
                      >
                        #{t}
                      </span>
                    ))}
                  </div>
                </Reveal>
              )}
            </div>
            {work.excerpt && (
              <Reveal delay={0.15} className="col-span-12 md:col-span-5 md:pl-8">
                <p
                  className="type-body-l"
                  style={{ color: 'var(--fg-muted)' }}
                >
                  {work.excerpt}
                </p>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      {/* Challenge / approach (dark) */}
      {work.description && (
        <section
          data-theme="dark"
          className="relative py-24 md:py-32 lg:py-40"
        >
          <div className="container-x">
            <div className="mb-14 md:mb-20">
              <Eyebrow>ОПИСАНИЕ</Eyebrow>
            </div>
            <div className="grid-12 gap-y-12">
              <div className="col-span-12 md:col-span-10 md:col-start-2">
                <div
                  className="type-body-l whitespace-pre-wrap"
                  style={{ color: 'var(--fg-base)', maxWidth: '68ch' }}
                >
                  {work.description}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Gallery — full-bleed image stack (dark) */}
      {work.images.length > 0 && (
        <section
          data-theme="dark"
          className="relative pb-24 md:pb-32 lg:pb-40"
        >
          <div className="container-x mb-14 md:mb-20">
            <Eyebrow>ГАЛЕРЕЯ</Eyebrow>
          </div>
          <CaseStudyGallery images={work.images} title={work.title} />
        </section>
      )}

      {/* Spec sheet (light) */}
      <section
        data-theme="light"
        className="relative py-24 md:py-32 lg:py-40"
      >
        <div className="container-x">
          <div className="mb-14 md:mb-20">
            <Eyebrow>СПЕЦИФИКАЦИЯ</Eyebrow>
          </div>
          <CaseStudySpecs
            rows={specRows}
            quote={
              work.excerpt
                ? {
                    body: work.excerpt,
                    attribution: 'Innertalk Studio',
                  }
                : undefined
            }
          />
        </div>
      </section>

      {/* Related works (light) */}
      {related.length > 0 && (
        <section
          data-theme="light"
          className="relative pb-24 md:pb-32 lg:pb-40"
          style={{ borderTop: '1px solid var(--line-hairline)' }}
        >
          <div className="container-x pt-24 md:pt-32">
            <div className="mb-14 md:mb-20 grid-12 items-end gap-y-6">
              <div className="col-span-12 md:col-span-8">
                <Eyebrow>СМЕЖНЫЕ ПРОЕКТЫ</Eyebrow>
                <h2 className="type-display-l mt-6">Ещё одно — ещё точнее.</h2>
              </div>
              <div className="col-span-12 md:col-span-4 md:justify-self-end">
                <Link
                  href="/works"
                  className="type-eyebrow inline-flex items-center gap-3"
                  style={{ color: 'var(--fg-base)' }}
                >
                  ВСЕ РАБОТЫ
                  <span
                    aria-hidden
                    className="h-px w-8"
                    style={{ background: 'var(--fg-base)' }}
                  />
                  <span aria-hidden>→</span>
                </Link>
              </div>
            </div>
          </div>
          <div className="pl-6 md:pl-10 lg:pl-16">
            <RelatedWorks works={related} />
          </div>
        </section>
      )}

      {/* Next project CTA (dark) */}
      {next && next.id !== work.id && (
        <section
          data-theme="dark"
          className="relative py-24 md:py-32 lg:py-40 group/next overflow-hidden"
        >
          <div className="container-x">
            <div className="grid-12 items-end gap-y-10">
              <div className="col-span-12 md:col-span-8">
                <Eyebrow>NEXT · {String(((idx + 1) % all.length) + 1).padStart(2, '0')}</Eyebrow>
                <Link
                  href={`/works/${next.slug}`}
                  className="type-display-l mt-6 inline-flex items-start gap-4 group/link"
                >
                  <span>{next.title}</span>
                  <ArrowRight
                    size={40}
                    className="mt-4 transition-transform duration-500 ease-out-expo group-hover/link:translate-x-2"
                  />
                </Link>
              </div>

              {next.coverUrl && (
                <div className="col-span-12 md:col-span-4 md:justify-self-end">
                  <Link
                    href={`/works/${next.slug}`}
                    className="block relative w-full md:w-80 aspect-[4/5] overflow-hidden rounded-lg"
                  >
                    <Image
                      src={next.coverUrl}
                      alt={next.title}
                      fill
                      sizes="320px"
                      className="object-cover transition-transform duration-[900ms] ease-out-expo hover:scale-[1.02]"
                    />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
