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
      onChange(normalizeHex(nextValue));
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
    setInputValue(nextValue.toUpperCase());
    onChange(nextValue.toUpperCase());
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
    <div className="space-y-2">
      <label className="text-sm font-medium text-text">{label}</label>

      <div className="flex items-center gap-2 rounded-lg border border-border bg-input p-2">
        <input
          type="color"
          value={isValidHex(value) ? normalizeHex(value) : '#000000'}
          onChange={(event) => handlePickerChange(event.target.value)}
          aria-label={`${label} color picker`}
          className="h-9 w-10 cursor-pointer rounded border-0 bg-transparent p-0"
        />

        <input
          type="text"
          value={inputValue}
          onChange={(event) => handleTextChange(event.target.value)}
          onBlur={handleBlur}
          aria-label={`${label} HEX value`}
          spellCheck={false}
          className="min-w-0 flex-1 bg-transparent font-mono text-sm text-text outline-none"
          placeholder="#6366F1"
        />

        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copy ${label} color`}
          className="rounded-md p-2 text-text-secondary transition hover:bg-background hover:text-text"
        >
          {copied ? <Check size={16} /> : <Copy size={16} />}
        </button>
      </div>
    </div>
  );
}
