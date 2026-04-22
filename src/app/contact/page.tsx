import Reveal from '@/components/Reveal';
import Eyebrow from '@/components/Eyebrow';
import ContactForm from '@/components/ContactForm';
import { contact } from '@/lib/copy';

export const metadata = {
  title: 'Контакт',
  description: 'Напишите. Ответим в течение одного рабочего дня.',
};

export default function ContactPage() {
  return (
    <>
      {/* Main (light) */}
      <section
        data-theme="light"
        className="relative pt-36 md:pt-44 pb-24 md:pb-40"
      >
        <div className="container-x">
          <Reveal>
            <Eyebrow>{contact.eyebrow}</Eyebrow>
          </Reveal>
          <div className="grid-12 mt-6 md:mt-10 items-end gap-y-10">
            <Reveal delay={0.1} className="col-span-12 md:col-span-9">
              <h1 className="type-display-xxl">{contact.title}</h1>
            </Reveal>
            <Reveal delay={0.2} className="col-span-12 md:col-span-3">
              <p
                className="type-body-l"
                style={{ color: 'var(--fg-muted)' }}
              >
                {contact.sub}
              </p>
            </Reveal>
          </div>

          {/* Form + metadata */}
          <div className="grid-12 mt-20 md:mt-28 gap-y-16 items-start">
            <div className="col-span-12 md:col-span-7">
              <ContactForm />
            </div>

            <aside className="col-span-12 md:col-span-4 md:col-start-9 flex flex-col gap-12">
              <MetaBlock label="ГОТОВНОСТЬ">
                <p
                  className="type-body"
                  style={{ color: 'var(--fg-base)' }}
                >
                  {contact.meta.availability}
                </p>
              </MetaBlock>

              <MetaBlock label="ПРЯМАЯ ПОЧТА">
                <a
                  href={`mailto:${contact.meta.email}`}
                  className="type-h3 transition-colors hover:[color:var(--accent-hover)]"
                  style={{ color: 'var(--fg-base)' }}
                >
                  {contact.meta.email}
                </a>
              </MetaBlock>

              <MetaBlock label="КООРДИНАТЫ">
                <p
                  className="type-body tabular"
                  style={{ color: 'var(--fg-base)' }}
                >
                  {contact.meta.coords}
                </p>
                <p
                  className="type-micro mt-1"
                  style={{ color: 'var(--fg-subtle)' }}
                >
                  {contact.meta.city} · {contact.meta.tz}
                </p>
              </MetaBlock>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

function MetaBlock({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div
      className="pt-5"
      style={{ borderTop: '1px solid var(--line-hairline)' }}
    >
      <div
        className="type-micro mb-3"
        style={{ color: 'var(--fg-subtle)' }}
      >
        {label}
      </div>
      {children}
    </div>
  );
}
