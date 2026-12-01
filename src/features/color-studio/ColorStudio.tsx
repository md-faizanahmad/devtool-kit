import { RotateCcw } from 'lucide-react';
import { useColorTheme } from './hooks/useColorTheme';
import type { ColorTheme } from './color-studio.types';
import ThemePreview from './components/ThemePreview';
import ColorSettings from './components/ColorSettings';
import ThemeExport from './components/ThemeExport';

export default function ColorStudio() {
  const { theme, updateColor, updateThemeName, switchMode, resetTheme } =
    useColorTheme();

  const handleThemeModeChange = (mode: ColorTheme['mode']) => {
    switchMode(mode);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="min-w-0 flex-1">
          <label
            htmlFor="theme-name"
            className="mb-2 block text-sm font-medium text-text"
          >
            Theme Name
          </label>

          <input
            id="theme-name"
            type="text"
            value={theme.name}
            onChange={(event) => updateThemeName(event.target.value)}
            maxLength={40}
            className="w-full max-w-sm rounded-lg border border-border bg-input px-3 py-2 text-sm text-text outline-none focus:border-primary"
            placeholder="My Custom Theme"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            className="flex rounded-lg border border-border p-1"
            role="group"
            aria-label="Theme mode"
          >
            {(['light', 'dark'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => handleThemeModeChange(mode)}
                aria-pressed={theme.mode === mode}
                className={`rounded-md px-3 py-2 text-sm capitalize transition ${
                  theme.mode === mode
                    ? 'bg-primary text-white'
                    : 'text-text-secondary hover:bg-input'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={resetTheme}
            className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm text-text-secondary transition hover:bg-input hover:text-text"
          >
            <RotateCcw size={15} />
            Reset
          </button>
        </div>
      </div>

      <section className="space-y-3">
        <h2 className="font-semibold text-text">Live Preview</h2>
        <ThemePreview colors={theme.colors} />
      </section>

      <section className="space-y-3">
        <h2 className="font-semibold text-text">Customize Colors</h2>
        <ColorSettings colors={theme.colors} onColorChange={updateColor} />
      </section>

      <ThemeExport theme={theme} />
    </div>
  );
}
