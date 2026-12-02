import { useState } from 'react';
import { RotateCcw, WandSparkles } from 'lucide-react';
import { useColorTheme } from '../hooks/useColorTheme';
import type { ThemeExportFormat } from '../color-studio.types';
import ColorSettings from './ColorSettings';
import ThemeExport from './ThemeExport';

export default function ColorStudio() {
  const { theme, updateColor, updateThemeName, switchMode, resetTheme } =
    useColorTheme();

  const [generatedFormat, setGeneratedFormat] =
    useState<ThemeExportFormat | null>(null);

  const [isGenerated, setIsGenerated] = useState(false);

  const handleGenerate = () => {
    setGeneratedFormat(null);
    setIsGenerated(true);
  };

  const handleColorChange = (
    key: Parameters<typeof updateColor>[0],
    value: string,
  ) => {
    updateColor(key, value);
    setIsGenerated(false);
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
    <div className="space-y-6">
      {/* Theme Settings */}
      <section className="space-y-4 rounded-xl border border-border p-4 sm:p-5">
        <div>
          <h2 className="font-semibold text-text">Theme Settings</h2>
          <p className="mt-1 text-sm text-text-secondary">
            Name your theme and choose a starting color preset.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label
              htmlFor="theme-name"
              className="text-sm font-medium text-text"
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
              className="w-full rounded-lg border border-border bg-input px-3 py-2.5 text-sm text-text outline-none focus:border-primary"
            />
          </div>

          <div className="space-y-2">
            <span className="block text-sm font-medium text-text">
              Theme Mode
            </span>

            <div className="flex rounded-lg border border-border p-1">
              {(['light', 'dark'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => handleModeChange(mode)}
                  aria-pressed={theme.mode === mode}
                  className={`flex-1 rounded-md px-3 py-2 text-sm capitalize transition ${
                    theme.mode === mode
                      ? 'bg-primary text-white'
                      : 'text-text-secondary hover:bg-input'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Color Settings */}
      <section className="space-y-4">
        <div>
          <h2 className="font-semibold text-text">Customize Colors</h2>
          <p className="mt-1 text-sm text-text-secondary">
            Choose colors for your website design system.
          </p>
        </div>

        <ColorSettings
          colors={theme.colors}
          onColorChange={handleColorChange}
        />
      </section>

      {/* Generate Theme */}
      <section className="space-y-4 rounded-xl border border-border p-4 sm:p-5">
        <div>
          <h2 className="font-semibold text-text">Generate Theme</h2>
          <p className="mt-1 text-sm text-text-secondary">
            Generate reusable theme code after customizing your colors.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={handleGenerate}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <WandSparkles size={17} />
            Generate Theme
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm text-text-secondary transition hover:bg-input hover:text-text"
          >
            <RotateCcw size={16} />
            Reset Colors
          </button>
        </div>

        {!isGenerated && (
          <p className="text-sm text-text-secondary">
            Customize your colors and click Generate Theme to see the output.
          </p>
        )}
      </section>

      {/* Output */}
      {isGenerated && (
        <ThemeExport theme={theme} initialFormat={generatedFormat ?? 'css'} />
      )}
    </div>
  );
}
