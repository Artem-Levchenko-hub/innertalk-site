import Link from 'next/link';
import Eyebrow from './Eyebrow';

type Props = {
  eyebrowNumber?: string;
  eyebrowLabel?: string;
  title1: string;
  title2: string;
  buttonLabel: string;
  buttonHref: string;
  theme?: 'light' | 'dark';
};

export default function CTABand({
  eyebrowNumber,
  eyebrowLabel = 'НАЧАТЬ',
  title1,
  title2,
  buttonLabel,
  buttonHref,
  theme = 'dark',
}: Props) {
  return (
    <section
      data-theme={theme}
      className="relative py-24 md:py-32 lg:py-40"
    >
      <div className="container-x">
        <div className="mb-8 md:mb-12">
          <Eyebrow number={eyebrowNumber}>{eyebrowLabel}</Eyebrow>
        </div>
        <div className="grid-12 items-end gap-y-10">
          <h2 className="col-span-12 md:col-span-9 type-display-l">
            <span className="block">{title1}</span>
            <span className="block" style={{ color: 'var(--fg-muted)' }}>
              {title2}
            </span>
          </h2>
          <div className="col-span-12 md:col-span-3 md:justify-self-end">
            <Link
              href={buttonHref}
              className="btn btn-primary"
            >
              {buttonLabel} <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
