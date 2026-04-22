import Link from 'next/link';
import { footer, brand, nav } from '@/lib/copy';

export default function Footer() {
  return (
    <footer
      data-theme="dark"
      className="relative"
      style={{
        background: 'var(--bg-sunken)',
        color: 'var(--fg-base)',
      }}
    >
      <div className="container-x pt-24 pb-10 md:pt-32 md:pb-12">
        {/* Top row — wordmark, tagline, coordinates */}
        <div className="grid grid-cols-12 gap-6 md:gap-8 items-start">
          <div className="col-span-12 md:col-span-7">
            <Link
              href="/"
              className="font-display text-[15px] font-medium inline-flex items-center gap-3"
              style={{ color: 'var(--fg-base)' }}
            >
              <span
                aria-hidden
                className="block h-[7px] w-[7px] rounded-full"
                style={{ background: 'var(--accent)' }}
              />
              Innertalk
              <span style={{ color: 'var(--fg-subtle)' }}>/Studio</span>
            </Link>
            <p
              className="type-body-l mt-8 max-w-md"
              style={{ color: 'var(--fg-muted)' }}
            >
              {footer.tagline}
            </p>
          </div>

          <div className="col-span-12 md:col-span-5 md:col-start-8">
            <div
              className="type-micro mb-2"
              style={{ color: 'var(--fg-subtle)' }}
            >
              COORDINATES
            </div>
            <div
              className="type-body tabular"
              style={{ color: 'var(--fg-base)' }}
            >
              {footer.coords}
            </div>
            <div
              className="type-micro mt-1"
              style={{ color: 'var(--fg-subtle)' }}
            >
              {brand.timezone}
            </div>
          </div>
        </div>

        {/* Hairline separator */}
        <div
          className="my-16 md:my-20 h-px"
          style={{ background: 'var(--line-hairline)' }}
        />

        {/* Columns */}
        <div className="grid grid-cols-12 gap-6 md:gap-8">
          {footer.columns.map((col, i) => (
            <div key={i} className="col-span-6 md:col-span-3">
              <div
                className="type-micro mb-5"
                style={{ color: 'var(--fg-subtle)' }}
              >
                {col.title.toUpperCase()}
              </div>
              <ul className="flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="type-body transition-colors duration-300 hover:[color:var(--accent-hover)]"
                      style={{ color: 'var(--fg-base)' }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* CTA column */}
          <div className="col-span-12 md:col-span-3">
            <div
              className="type-micro mb-5"
              style={{ color: 'var(--fg-subtle)' }}
            >
              НАЧАТЬ
            </div>
            <Link
              href={nav.cta.href}
              className="type-h3 inline-flex items-center gap-3 transition-all duration-500 hover:[color:var(--accent-hover)]"
              style={{ color: 'var(--fg-base)' }}
            >
              {nav.cta.label}
              <span aria-hidden>→</span>
            </Link>
            <p
              className="type-micro mt-4"
              style={{ color: 'var(--fg-subtle)' }}
            >
              {brand.availability.toUpperCase()}
            </p>
          </div>
        </div>

        {/* Bottom row */}
        <div
          className="mt-20 pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
          style={{ borderTop: '1px solid var(--line-hairline)' }}
        >
          <span
            className="type-micro"
            style={{ color: 'var(--fg-subtle)' }}
          >
            {footer.copyright}
          </span>
          <span
            className="type-micro tabular"
            style={{ color: 'var(--fg-subtle)' }}
          >
            site.innertalk.ru · v2.0
          </span>
        </div>
      </div>
    </footer>
  );
}
