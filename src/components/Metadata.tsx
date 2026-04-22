import type { ReactNode } from 'react';

type Row = {
  label: string;
  value: ReactNode;
};

type Props = {
  rows: Row[];
  align?: 'left' | 'right';
};

/**
 * Mono key/value metadata block — studio coordinates, project specs, etc.
 * Editorial magazine-style layout with hairline separators.
 */
export default function Metadata({ rows, align = 'left' }: Props) {
  return (
    <dl className="flex flex-col">
      {rows.map((r, i) => (
        <div
          key={i}
          className="flex items-baseline gap-6 py-3"
          style={{
            borderTop: i === 0 ? `1px solid var(--line-hairline)` : 'none',
            borderBottom: `1px solid var(--line-hairline)`,
          }}
        >
          <dt
            className="type-micro shrink-0"
            style={{ color: 'var(--fg-subtle)', minWidth: '7rem' }}
          >
            {r.label.toUpperCase()}
          </dt>
          <dd
            className={`type-body flex-1 ${align === 'right' ? 'text-right' : ''}`}
            style={{ color: 'var(--fg-base)' }}
          >
            {r.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
