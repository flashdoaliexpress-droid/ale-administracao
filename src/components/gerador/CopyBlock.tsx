import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

interface Props {
  label: string;
  value: string;
  multiline?: boolean;
}

export default function CopyBlock({ label, value, multiline }: Props) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // ignore
    }
  };

  return (
    <div className="bg-dark-800 border border-dark-border rounded-sm p-5">
      <div className="flex items-center justify-between mb-3">
        <p className="label-caps text-accent">{label}</p>
        <button
          onClick={copy}
          className="flex items-center gap-1.5 text-[11px] tracking-wide uppercase text-dark-text-dim hover:text-accent transition-colors"
        >
          {copied ? (
            <>
              <Check size={12} /> Copiado
            </>
          ) : (
            <>
              <Copy size={12} /> Copiar
            </>
          )}
        </button>
      </div>
      <div
        className={`text-sm text-dark-text leading-relaxed whitespace-pre-wrap ${
          multiline ? 'font-body' : 'font-mono text-xs text-dark-text-dim'
        }`}
      >
        {value}
      </div>
    </div>
  );
}
