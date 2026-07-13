import { SelectHTMLAttributes, forwardRef, ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';

interface Props extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  children: ReactNode;
}

const Select = forwardRef<HTMLSelectElement, Props>(function Select(
  { label, className = '', children, ...rest },
  ref
) {
  return (
    <label className="block">
      {label && <span className="label-caps block mb-2">{label}</span>}
      <div className="relative">
        <select
          ref={ref}
          className={`w-full appearance-none bg-dark-900 border border-dark-border text-dark-text px-3 py-2.5 pr-10 text-sm rounded-sm outline-none transition-colors duration-200 focus:border-accent ${className}`}
          {...rest}
        >
          {children}
        </select>
        <ChevronDown
          size={16}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-dark-text-dim pointer-events-none"
        />
      </div>
    </label>
  );
});

export default Select;
