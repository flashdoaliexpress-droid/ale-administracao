import { InputHTMLAttributes, forwardRef } from 'react';

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

const Input = forwardRef<HTMLInputElement, Props>(function Input(
  { label, className = '', ...rest },
  ref
) {
  return (
    <label className="block">
      {label && <span className="label-caps block mb-2">{label}</span>}
      <input
        ref={ref}
        className={`w-full bg-dark-900 border border-dark-border text-dark-text placeholder:text-dark-text-mute px-3 py-2.5 text-sm rounded-sm outline-none transition-colors duration-200 focus:border-accent ${className}`}
        {...rest}
      />
    </label>
  );
});

export default Input;
