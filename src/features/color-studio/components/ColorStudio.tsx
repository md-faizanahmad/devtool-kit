import { useState } from 'react';
import { RotateCcw, WandSparkles } from 'lucide-react';
import { useColorTheme } from '../hooks/useColorTheme';
import type { ThemeColors } from '../color-studio.types';
import ColorSettings from './ColorSettings';
import ThemeExport from './ThemeExport';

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

export default function ColorStudio() {
  const { theme, updateColor, updateThemeName, switchMode, resetTheme } =
    useColorTheme();

  const [isGenerated, setIsGenerated] = useState(false);

  const handleColorChange = (key: keyof ThemeColors, value: string) => {
    updateColor(key, value);
    setIsGenerated(false);
  };

  const handleGenerate = () => {
    setIsGenerated(true);
  };

  const handleReset = () => {
    resetTheme();
    setIsGenerated(false);
  };

  const handleModeChange = (mode: 'light' | 'dark') => {
    switchMode(mode);
    setIsGenerated(false);
  };

  return (
    <div className="w-full space-y-8">
      {/* Theme Settings */}
      <section className="space-y-4">
        <h2 className="text-base font-semibold text-text">Theme Settings</h2>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <label
              htmlFor="theme-name"
              className="block text-sm font-medium text-text"
            >
              Theme Name
            </label>

            <input
              id="theme-name"
              type="text"
              value={theme.name}
              maxLength={40}
              onChange={(event) => {
                updateThemeName(event.target.value);
                setIsGenerated(false);
              }}
              placeholder="My Custom Theme"
              className="w-full border-b border-border bg-transparent px-0 py-2 text-sm text-text outline-none placeholder:text-text-secondary focus:border-primary"
            />
          </div>

          <div className="space-y-2">
            <span className="block text-sm font-medium text-text">
              Theme Mode
            </span>

            <div className="flex items-center gap-5">
              {(['light', 'dark'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => handleModeChange(mode)}
                  aria-pressed={theme.mode === mode}
                  className={`py-2 text-sm capitalize transition-colors ${
                    theme.mode === mode
                      ? 'font-semibold text-primary'
                      : 'text-text-secondary hover:text-text'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Selected Colors */}
      <section className="sticky top-0 z-20 -mx-4 border-y border-border bg-background/95 px-4 py-3 backdrop-blur-sm sm:-mx-6 sm:px-6">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="text-sm font-semibold text-text">Selected Colors</h2>
          <span className="text-xs text-text-secondary">
            {COLOR_LABELS.length} color tokens
          </span>
        </div>

        <div
          className="flex gap-4 overflow-x-auto pb-1"
          aria-label="Current theme colors"
        >
          {COLOR_LABELS.map(({ key, label }) => (
            <div
              key={key}
              className="flex w-16 shrink-0 flex-col gap-1.5"
              title={`${label}: ${theme.colors[key]}`}
            >
              <div
                className="h-8 w-full border border-border"
                style={{ backgroundColor: theme.colors[key] }}
                aria-label={`${label} color swatch`}
                role="img"
              />

              <span className="truncate text-xs text-text-secondary">
                {label}
              </span>

              <span className="truncate font-mono text-[10px] text-text">
                {theme.colors[key].toUpperCase()}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Color Settings */}
      <section className="space-y-4">
        <div>
          <h2 className="text-base font-semibold text-text">
            Customize Colors
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            Choose colors for your website design system.
          </p>
        </div>

        <ColorSettings
          colors={theme.colors}
          onColorChange={handleColorChange}
        />
      </section>

      {/* Generate Actions */}
      <section className="space-y-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={handleGenerate}
            className="inline-flex min-h-11 items-center justify-center gap-2 bg-primary px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <WandSparkles size={16} />
            Generate Theme
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-11 items-center justify-center gap-2 px-4 py-2.5 text-sm text-text-secondary transition-colors hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <RotateCcw size={15} />
            Reset Colors
          </button>
        </div>

        {!isGenerated && (
          <p className="text-sm text-text-secondary">
            Customize your colors, then generate your theme to view the output.
          </p>
        )}
      </section>

      {/* Generated Output */}
      {isGenerated && <ThemeExport theme={theme} />}
    </div>
  );
}
