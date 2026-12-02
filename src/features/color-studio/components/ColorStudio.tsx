import { useState } from 'react';
import { RotateCcw, WandSparkles } from 'lucide-react';
import { useColorTheme } from '../hooks/useColorTheme';
import type { ThemeColors } from '../color-studio.types';
import ColorSettings from './ColorSettings';
import ThemeExport from './ThemeExport';
import SelectedColorsBar from './SelectedColorsBar';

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

      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-text">Theme Settings</h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
          {/* Theme Name */}
          <div className="space-y-1.5">
            <label
              htmlFor="theme-name"
              className="block text-xs font-medium text-text-secondary"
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
              className="h-9 w-full border-b border-border bg-transparent px-0 text-sm text-text outline-none placeholder:text-text-secondary focus:border-primary"
            />
          </div>

          {/* Theme Mode */}
          <div className="space-y-1.5">
            <span className="block text-xs font-medium text-text-secondary">
              Theme Mode
            </span>

            <div
              className="inline-flex items-center gap-1"
              role="group"
              aria-label="Select theme mode"
            >
              {(['light', 'dark'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => handleModeChange(mode)}
                  aria-pressed={theme.mode === mode}
                  className={`min-h-9 min-w-20 px-3 py-2 text-sm font-medium capitalize transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    theme.mode === mode
                      ? 'bg-primary text-white'
                      : 'bg-input text-text-secondary hover:text-text'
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
      <SelectedColorsBar colors={theme.colors} />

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
