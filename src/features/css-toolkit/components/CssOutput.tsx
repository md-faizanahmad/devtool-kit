import { Check, Copy } from 'lucide-react';
import { useState } from 'react';

interface CssOutputProps {
  value: string;
  title?: string;
}

const CssOutput = ({ value, title = 'Output' }: CssOutputProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!value) return;

    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex min-h-80 flex-col overflow-hidden rounded-xl border border-border bg-surface">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-sm font-medium text-text-primary">{title}</span>

        <button
          type="button"
          onClick={handleCopy}
          disabled={!value}
          className="flex items-center gap-2 text-xs text-text-secondary transition-colors hover:text-text-primary disabled:opacity-50"
        >
          {copied ? <Check size={15} /> : <Copy size={15} />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>

      <pre className="min-h-80 flex-1 overflow-auto p-4 font-mono text-sm leading-6 text-text-primary">
        {value || 'Your processed CSS will appear here...'}
      </pre>

      <div className="border-t border-border px-4 py-2">
        <span className="text-xs text-text-secondary">
          {value.length} characters
        </span>
      </div>
    </div>
  );
};

export default CssOutput;
