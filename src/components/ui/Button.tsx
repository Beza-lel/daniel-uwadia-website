import Link from 'next/link';
import { cn } from '@/lib/utils';
import { ArrowRight } from 'lucide-react';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'white';

interface ButtonProps {
  href?: string;
  variant?: Variant;
  children: React.ReactNode;
  className?: string;
  withArrow?: boolean;
  external?: boolean;
  type?: 'button' | 'submit';
  disabled?: boolean;
  onClick?: () => void;
}

const variants: Record<Variant, string> = {
  primary:
    'bg-brand-blue text-white hover:bg-brand-blue-hover shadow-sm',
  secondary:
    'bg-bg-secondary text-text-primary hover:bg-border-subtle',
  outline:
    'border-2 border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white',
  ghost:
    'text-brand-blue hover:bg-bg-blue',
  white:
    'bg-white text-brand-blue hover:bg-white/90 shadow-sm',
};

export function Button({
  href,
  variant = 'primary',
  children,
  className,
  withArrow,
  external,
  type = 'button',
  disabled,
  onClick,
}: ButtonProps) {
  const classes = cn(
    'inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold rounded-xl transition-all duration-200',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue',
    variants[variant],
    disabled && 'opacity-50 cursor-not-allowed',
    className
  );

  if (href) {
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
          {children}
          {withArrow && <ArrowRight className="w-4 h-4" />}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
        {withArrow && <ArrowRight className="w-4 h-4" />}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} disabled={disabled} onClick={onClick}>
      {children}
      {withArrow && <ArrowRight className="w-4 h-4" />}
    </button>
  );
}
