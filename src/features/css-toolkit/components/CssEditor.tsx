interface CssEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

const CssEditor = ({
  value,
  onChange,
  placeholder = 'Paste your CSS code here...',
}: CssEditorProps) => {
  return (
    <div className="flex min-h-80 flex-col overflow-hidden rounded-xl border border-border bg-surface">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="text-sm font-medium text-text-primary">Input CSS</span>

        <button
          type="button"
          onClick={() => onChange('')}
          disabled={!value}
          className="text-xs text-text-secondary transition-colors hover:text-text-primary disabled:opacity-50"
        >
          Clear
        </button>
      </div>

      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        spellCheck={false}
        className="min-h-80 w-full flex-1 resize-y bg-transparent p-4 font-mono text-sm leading-6 text-text-primary outline-none placeholder:text-text-secondary"
      />

      <div className="border-t border-border px-4 py-2">
        <span className="text-xs text-text-secondary">
          {value.length} characters
        </span>
      </div>
    </div>
  );
};

export default CssEditor;
