import AppLayout from '@/components/layout/AppLayout';
import ColorStudio from './components/ColorStudio';
import BackToTools from '@/shared/BackToTools';

export default function ColorStudioPage() {
  return (
    <AppLayout>
      <div className="mx-auto w-full max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:py-8">
        <BackToTools />

        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-text sm:text-3xl">
            Color Studio
          </h1>

          <p className="max-w-2xl text-sm text-text-secondary sm:text-base">
            Create beautiful color palettes, customize your website theme,
            preview your design, and export reusable design tokens.
          </p>
        </div>

        <ColorStudio />
      </div>
    </AppLayout>
  );
}
