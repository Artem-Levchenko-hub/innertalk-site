import Link from 'next/link';

export default function NotFound() {
  return (
    <section
      data-theme="light"
      className="relative min-h-[100svh] flex items-center pt-24"
    >
      <div className="container-x">
        <div className="grid-12 items-end gap-y-12">
          <div className="col-span-12 md:col-span-8">
            <span
              className="type-micro tabular"
              style={{ color: 'var(--fg-subtle)' }}
            >
              ERROR · 404 · NOT FOUND
            </span>
            <h1 className="type-display-xxl mt-6">
              <span className="block">Страницы нет.</span>
              <span className="block" style={{ color: 'var(--fg-muted)' }}>
                Но мы есть.
              </span>
            </h1>
          </div>
          <div className="col-span-12 md:col-span-4 md:pl-8 flex flex-col gap-8">
            <p
              className="type-body-l"
              style={{ color: 'var(--fg-muted)' }}
            >
              Возможно, ссылка устарела или адрес набран с опечаткой. Вернитесь на главную или напишите нам.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/" className="btn btn-primary">
                На главную <span aria-hidden>→</span>
              </Link>
              <Link
                href="/contact"
                className="type-eyebrow inline-flex items-center gap-3"
                style={{ color: 'var(--fg-base)' }}
              >
                НАПИСАТЬ <span aria-hidden>↗</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
