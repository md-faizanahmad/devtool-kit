import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { isValidHex, normalizeHex } from '../utils/color-utils';

interface ColorPickerFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

export default function ColorPickerField({
  label,
  value,
  onChange,
}: ColorPickerFieldProps) {
  const [copied, setCopied] = useState(false);
  const [inputValue, setInputValue] = useState(value);

  const handleTextChange = (nextValue: string) => {
    setInputValue(nextValue);

    if (isValidHex(nextValue)) {
      const normalized = normalizeHex(nextValue);
      onChange(normalized);
    }
  };

  const handleBlur = () => {
    if (isValidHex(inputValue)) {
      const normalized = normalizeHex(inputValue);
      setInputValue(normalized);
      onChange(normalized);
    } else {
      setInputValue(value);
    }
  };

  const handlePickerChange = (nextValue: string) => {
    const normalized = normalizeHex(nextValue);
    setInputValue(normalized);
    onChange(normalized);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-w-0 space-y-2">
      <label className="block text-xs font-medium text-text-secondary">
        {label}
      </label>

      <div className="flex items-center gap-3">
        <label
          className="relative h-10 w-10 shrink-0 cursor-pointer overflow-hidden border border-border"
          style={{ backgroundColor: value }}
          title={`Choose ${label}`}
        >
          <input
            type="color"
            value={isValidHex(value) ? normalizeHex(value) : '#000000'}
            onChange={(event) => handlePickerChange(event.target.value)}
            aria-label={`Choose ${label}`}
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          />
        </label>

        <input
          type="text"
          value={inputValue}
          onChange={(event) => handleTextChange(event.target.value)}
          onBlur={handleBlur}
          aria-label={`${label} HEX value`}
          spellCheck={false}
          placeholder="#6366F1"
          className="h-9 min-w-0 flex-1 border-b border-border bg-transparent px-0 font-mono text-sm text-text outline-none placeholder:text-text-secondary focus:border-primary"
        />

        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copy ${label} color`}
          title="Copy HEX color"
          className="flex h-9 w-9 shrink-0 items-center justify-center text-text-secondary transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          {copied ? <Check size={15} /> : <Copy size={15} />}
        </button>
      </div>
    </div>
  );
}
