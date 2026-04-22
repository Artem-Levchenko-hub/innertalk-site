import type { ReactNode } from 'react';

type Row = {
  label: string;
  value: ReactNode;
};

type Props = {
  rows: Row[];
  quote?: {
    body: string;
    attribution?: string;
  };
};

/**
 * Editorial spec sheet — left: mono key/value list. Right: optional outcome quote.
 * Mirrors a magazine tech spec page.
 */
export default function CaseStudySpecs({ rows, quote }: Props) {
  return (
    <div className="grid-12 gap-y-12 items-start">
      <div className="col-span-12 md:col-span-5">
        <dl>
          {rows.map((r, i) => (
            <div
              key={i}
              className="py-4 flex items-baseline gap-6"
              style={{
                borderTop:
                  i === 0 ? '1px solid var(--line-hairline)' : 'none',
                borderBottom: '1px solid var(--line-hairline)',
              }}
            >
              <dt
                className="type-micro shrink-0 w-28"
                style={{ color: 'var(--fg-subtle)' }}
              >
                {r.label.toUpperCase()}
              </dt>
              <dd className="type-body flex-1">{r.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {quote && (
        <div className="col-span-12 md:col-span-6 md:col-start-7">
          <blockquote className="type-display-l italic" style={{ fontStyle: 'italic' }}>
            “{quote.body}”
          </blockquote>
          {quote.attribution && (
            <div
              className="mt-6 type-micro"
              style={{ color: 'var(--fg-subtle)' }}
            >
              — {quote.attribution.toUpperCase()}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
