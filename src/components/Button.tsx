import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';

interface ButtonProps {
  to?: string;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'outline' | 'ghost';
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
}

export default function Button({
  to,
  href,
  onClick,
  variant = 'primary',
  className = '',
  children,
  ariaLabel,
}: ButtonProps) {
  const cls = `btn btn--${variant} ${className}`.trim();

  if (to) {
    return (
      <Link to={to} className={cls} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={cls} aria-label={ariaLabel}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={cls} aria-label={ariaLabel}>
      {children}
    </button>
  );
}
