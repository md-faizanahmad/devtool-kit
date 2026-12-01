import type { ThemeColors } from '../color-studio.types';

interface ThemePreviewProps {
  colors: ThemeColors;
}

export default function ThemePreview({ colors }: ThemePreviewProps) {
  return (
    <div
      className="overflow-hidden rounded-xl border shadow-sm"
      style={{
        backgroundColor: colors.background,
        color: colors.text,
        borderColor: colors.border,
      }}
    >
      {/* Navbar */}
      <header
        className="flex items-center justify-between border-b px-5 py-4"
        style={{ borderColor: colors.border }}
      >
        <span className="font-bold">Your Website</span>

        <nav className="hidden gap-5 text-sm sm:flex">
          <span style={{ color: colors.text }}>Home</span>
          <span style={{ color: colors.mutedText }}>About</span>
          <span style={{ color: colors.mutedText }}>Contact</span>
        </nav>

        <button
          type="button"
          className="rounded-lg px-4 py-2 text-sm font-medium"
          style={{
            backgroundColor: colors.primary,
            color: '#FFFFFF',
          }}
        >
          Get Started
        </button>
      </header>

      {/* Hero */}
      <main className="space-y-6 p-6 sm:p-8">
        <section className="space-y-3">
          <span
            className="text-sm font-semibold"
            style={{ color: colors.secondary }}
          >
            YOUR DESIGN SYSTEM
          </span>

          <h2 className="text-2xl font-bold sm:text-3xl">
            Build something beautiful.
          </h2>

          <p
            className="max-w-md text-sm leading-6"
            style={{ color: colors.mutedText }}
          >
            A live preview of your selected theme. Customize your colors and see
            how they work together.
          </p>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              className="rounded-lg px-5 py-2.5 text-sm font-medium"
              style={{
                backgroundColor: colors.primary,
                color: '#FFFFFF',
              }}
            >
              Primary Button
            </button>

            <button
              type="button"
              className="rounded-lg border px-5 py-2.5 text-sm font-medium"
              style={{
                backgroundColor: colors.surface,
                borderColor: colors.border,
                color: colors.text,
              }}
            >
              Secondary Button
            </button>
          </div>
        </section>

        {/* Cards */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div
            className="space-y-3 rounded-xl border p-4"
            style={{
              backgroundColor: colors.surface,
              borderColor: colors.border,
            }}
          >
            <h3 className="font-semibold">Card Component</h3>

            <p className="text-sm" style={{ color: colors.mutedText }}>
              Example surface and text colors.
            </p>

            <span
              className="inline-flex rounded-md px-2.5 py-1 text-xs font-medium"
              style={{
                backgroundColor: colors.success,
                color: '#FFFFFF',
              }}
            >
              Success
            </span>
          </div>

          <div
            className="space-y-3 rounded-xl border p-4"
            style={{
              backgroundColor: colors.surface,
              borderColor: colors.border,
            }}
          >
            <h3 className="font-semibold">Form Component</h3>

            <input
              type="text"
              placeholder="Enter your name"
              className="w-full rounded-lg border px-3 py-2 text-sm outline-none"
              style={{
                backgroundColor: colors.background,
                borderColor: colors.border,
                color: colors.text,
              }}
            />

            <div className="flex flex-wrap gap-2 text-xs font-medium">
              <span
                className="rounded-md px-2 py-1"
                style={{ backgroundColor: colors.warning, color: '#FFFFFF' }}
              >
                Warning
              </span>

              <span
                className="rounded-md px-2 py-1"
                style={{ backgroundColor: colors.danger, color: '#FFFFFF' }}
              >
                Error
              </span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
