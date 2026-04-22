import { clsx } from 'clsx';
import type { ReactNode } from 'react';

type Props = {
  number?: string;
  children: ReactNode;
  className?: string;
  subtle?: boolean;
};

export default function Eyebrow({ number, children, className, subtle }: Props) {
  return (
    <span
      className={clsx('type-eyebrow inline-flex items-center gap-2', className)}
      style={{ color: subtle ? 'var(--fg-subtle)' : 'var(--fg-muted)' }}
    >
      {number && (
        <>
          <span>{number}</span>
          <span className="opacity-50">/</span>
        </>
      )}
      {children}
    </span>
  );
}
