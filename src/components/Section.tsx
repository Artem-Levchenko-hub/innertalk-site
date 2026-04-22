import { clsx } from 'clsx';
import type { ReactNode, HTMLAttributes } from 'react';

type Theme = 'light' | 'dark';

type Props = {
  theme: Theme;
  number?: string;
  label?: string;
  children: ReactNode;
  className?: string;
  /** remove default vertical padding for full-bleed compositions */
  flush?: boolean;
  id?: string;
} & Omit<HTMLAttributes<HTMLElement>, 'children' | 'id' | 'className'>;

/**
 * A themed section wrapper. Sets data-theme for the ThemeObserver
 * and for the CSS token cascade. Renders the section label with
 * a numbered eyebrow when provided.
 */
export default function Section({
  theme,
  number,
  label,
  children,
  className,
  flush,
  id,
  ...rest
}: Props) {
  return (
    <section
      id={id}
      data-theme={theme}
      className={clsx(
        'relative',
        !flush && 'py-24 md:py-32 lg:py-40',
        className
      )}
      {...rest}
    >
      {(number || label) && (
        <div className="container-x mb-12 md:mb-16">
          <span className="type-eyebrow" style={{ color: 'var(--fg-muted)' }}>
            {number && <span className="mr-2">{number}</span>}
            {number && label && <span className="mr-2 opacity-50">/</span>}
            {label}
          </span>
        </div>
      )}
      {children}
    </section>
  );
}
