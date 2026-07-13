import { ButtonHTMLAttributes, forwardRef } from 'react';

type Variant = 'primary' | 'ghost' | 'outline' | 'accent';
type Size = 'sm' | 'md';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

const base =
  'inline-flex items-center justify-center gap-2 font-medium tracking-[0.06em] uppercase transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed focus-accent';

const variants: Record<Variant, string> = {
  primary:
    'bg-dark-text text-dark-900 hover:bg-accent hover:text-dark-950',
  ghost:
    'bg-transparent text-dark-text-dim hover:text-dark-text hover:bg-dark-800',
  outline:
    'bg-transparent text-dark-text border border-dark-border hover:border-accent hover:text-accent',
  accent:
    'bg-accent text-dark-950 hover:bg-accent-soft hover:shadow-accent-glow',
};

const sizes: Record<Size, string> = {
  sm: 'text-[11px] px-3 py-2 rounded-sm',
  md: 'text-[12px] px-4 py-2.5 rounded-sm',
};

const Button = forwardRef<HTMLButtonElement, Props>(function Button(
  { variant = 'outline', size = 'md', className = '', children, ...rest },
  ref
) {
  return (
    <button
      ref={ref}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
});

export default Button;
