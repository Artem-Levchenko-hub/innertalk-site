import ServicesDetail from '@/components/ServicesDetail';
import ProcessStrip from '@/components/ProcessStrip';
import CTABand from '@/components/CTABand';
import Eyebrow from '@/components/Eyebrow';
import Reveal from '@/components/Reveal';
import { services as copy } from '@/lib/copy';

export const metadata = {
  title: 'Дисциплины',
  description: 'Шесть направлений студии Innertalk. Один процесс. От брифа до запуска.',
};

export default function ServicesPage() {
  return (
    <>
      {/* Header (light) */}
      <section
        data-theme="light"
        className="relative pt-36 md:pt-44 pb-16 md:pb-24"
      >
        <div className="container-x">
          <Reveal>
            <Eyebrow>{copy.eyebrow}</Eyebrow>
          </Reveal>
          <div className="grid-12 mt-6 md:mt-10 items-end gap-y-8">
            <Reveal delay={0.1} className="col-span-12 md:col-span-8">
              <h1 className="type-display-xxl">{copy.title}</h1>
            </Reveal>
            <Reveal delay={0.2} className="col-span-12 md:col-span-4 md:pl-8">
              <p
                className="type-body-l"
                style={{ color: 'var(--fg-muted)' }}
              >
                {copy.sub}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Services detail (light) */}
      <section data-theme="light" className="relative pb-24 md:pb-40">
        <div className="container-x">
          <ServicesDetail />
        </div>
      </section>

      {/* Process (dark, pinned horizontal on desktop) */}
      <section data-theme="dark" className="relative">
        <div className="container-x pt-24 md:pt-32 lg:pt-40 pb-8 md:pb-12">
          <Eyebrow number={copy.process.eyebrow.split(' / ')[0]}>
            {copy.process.eyebrow.split(' / ')[1]}
          </Eyebrow>
          <h2 className="type-display-l mt-6 md:mt-10 max-w-4xl">
            <span className="block">{copy.process.title}</span>
            <span className="block" style={{ color: 'var(--fg-muted)' }}>
              {copy.process.titleAccent}
            </span>
          </h2>
        </div>
        <ProcessStrip steps={copy.process.steps} />
      </section>

      {/* CTA (dark) */}
      <CTABand
        eyebrowLabel="НАЧАТЬ"
        title1="Есть проект?"
        title2="Обсудим за 30 минут."
        buttonLabel="Обсудить проект"
        buttonHref="/contact"
        theme="dark"
      />
    </>
  );
}
