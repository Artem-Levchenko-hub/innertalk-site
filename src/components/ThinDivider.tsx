import { clsx } from 'clsx';
import type { ReactNode } from 'react';

type Props = {
  label?: ReactNode;
  className?: string;
};

/**
 * Horizontal hairline with an optional centered mono label.
 * Used between list rows and between sections.
 */
export default function ThinDivider({ label, className }: Props) {
  if (!label) {
    return <div className={clsx('hairline-x', className)} />;
  }
  return (
    <div className={clsx('relative flex items-center gap-4', className)}>
      <div className="hairline-x flex-1" />
      <span
        className="type-micro shrink-0"
        style={{ color: 'var(--fg-subtle)' }}
      >
        {label}
      </span>
      <div className="hairline-x flex-1" />
    </div>
  );
}
