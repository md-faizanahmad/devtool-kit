import AppLayout from '@/components/layout/AppLayout';
import BackToTools from '@/shared/BackToTools';
import DependencyAnalyzer from './components/DependencyAnalyzer';

export default function DependencyAnalyzerPage() {
  return (
    <AppLayout>
      <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-6 sm:px-6">
        <BackToTools />

        <header className="space-y-2">
          <h1 className="text-2xl font-bold text-text sm:text-3xl">
            Dependency Analyzer
          </h1>

          <p className="max-w-2xl text-sm text-text-secondary">
            Analyze your project's package dependencies, search and filter
            packages, and export a dependency report.
          </p>
        </header>

        <DependencyAnalyzer />
      </div>
    </AppLayout>
  );
}
