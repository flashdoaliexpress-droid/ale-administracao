import { HTMLAttributes, ReactNode } from 'react';

interface Props extends HTMLAttributes<HTMLSpanElement> {
  tone?: 'default' | 'accent' | 'success' | 'muted' | 'warn';
  children: ReactNode;
}

const tones: Record<NonNullable<Props['tone']>, string> = {
  default: 'bg-dark-700 text-dark-text-dim border-dark-border',
  accent: 'bg-accent/10 text-accent border-accent/30',
  success: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25',
  muted: 'bg-dark-800 text-dark-text-mute border-dark-border',
  warn: 'bg-rose-500/10 text-rose-400 border-rose-500/25',
};

export default function Tag({ tone = 'default', className = '', children, ...rest }: Props) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 text-[10px] tracking-[0.14em] uppercase border rounded-sm font-medium ${tones[tone]} ${className}`}
      {...rest}
    >
      {children}
    </span>
  );
}
