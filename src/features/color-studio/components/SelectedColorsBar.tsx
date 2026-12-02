import type { ThemeColors } from '../color-studio.types';

interface SelectedColorsBarProps {
  colors: ThemeColors;
}

const COLOR_LABELS: {
  key: keyof ThemeColors;
  label: string;
}[] = [
  { key: 'primary', label: 'Primary' },
  { key: 'secondary', label: 'Secondary' },
  { key: 'background', label: 'Background' },
  { key: 'surface', label: 'Surface' },
  { key: 'text', label: 'Text' },
  { key: 'mutedText', label: 'Muted Text' },
  { key: 'border', label: 'Border' },
  { key: 'success', label: 'Success' },
  { key: 'warning', label: 'Warning' },
  { key: 'danger', label: 'Danger' },
];

export default function SelectedColorsBar({ colors }: SelectedColorsBarProps) {
  return (
    <section
      className="sticky top-0 z-20 -mx-4 border-y border-border bg-background px-4 py-3 sm:-mx-6 sm:px-6"
      aria-label="Selected theme colors"
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="text-sm font-semibold text-text">Selected Colors</h2>

        <span className="text-xs text-text-secondary">
          {COLOR_LABELS.length} colors
        </span>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-1">
        {COLOR_LABELS.map(({ key, label }) => (
          <div
            key={key}
            className="flex w-16 shrink-0 flex-col gap-1.5"
            title={`${label}: ${colors[key]}`}
          >
            <div
              className="h-8 w-full border border-border"
              style={{ backgroundColor: colors[key] }}
              role="img"
              aria-label={`${label}: ${colors[key]}`}
            />

            <span className="truncate text-xs text-text-secondary">
              {label}
            </span>

            <span className="truncate font-mono text-[10px] text-text">
              {colors[key].toUpperCase()}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
