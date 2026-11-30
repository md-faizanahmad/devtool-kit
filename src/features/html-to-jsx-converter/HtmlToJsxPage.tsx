import AppLayout from '@/components/layout/AppLayout';
import HtmlToJsxConverter from './components/HtmlToJsxConverter';
import BackToTools from '@/shared/BackToTools';

const HtmlToJsxPage = () => {
  return (
    <AppLayout>
      <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-6">
        <BackToTools />

        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-text-primary">
            HTML to JSX Converter
          </h1>

          <p className="text-sm text-text-secondary">
            Convert HTML markup into React-compatible JSX with automatic
            attribute conversion and formatting options.
          </p>
        </div>

        <HtmlToJsxConverter />
      </div>
    </AppLayout>
  );
};

export default HtmlToJsxPage;
