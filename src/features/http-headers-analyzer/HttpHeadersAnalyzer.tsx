import { Search, Trash2 } from 'lucide-react';
import AppLayout from '@/components/layout/AppLayout';
import ActionButton from '@/shared/ActionButton';
import BackToTools from '@/shared/BackToTools';
import FeedbackMessage from '@/shared/FeedbackMessage';
import { useHttpHeaders } from './hooks/useHttpHeaders';
import HeaderSummary from './components/HeaderSummary';
import HeaderAnalysisList from './components/HeaderAnalysisList';

const HttpHeadersAnalyzer = () => {
  const { url, setUrl, result, loading, error, analyze, clear } =
    useHttpHeaders();

  return (
    <AppLayout>
      <div className="space-y-6">
        <BackToTools />

        <div>
          <h1 className="text-xl font-semibold text-text-primary">
            HTTP Headers Analyzer
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            Inspect HTTP response headers, security policies, caching
            directives, and CORS configuration.
          </p>
        </div>

        <section className="space-y-3">
          <label
            htmlFor="website-url"
            className="text-sm font-medium text-text-primary"
          >
            Website URL
          </label>

          <input
            id="website-url"
            type="url"
            value={url}
            onChange={(event) => setUrl(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && !loading) {
                void analyze();
              }
            }}
            placeholder="https://example.com"
            className="w-full rounded-lg border border-border bg-input px-3 py-2 text-sm text-text-primary"
          />

          <div className="flex flex-wrap gap-2">
            <ActionButton
              icon={<Search size={16} />}
              onClick={() => void analyze()}
              disabled={loading || !url.trim()}
            >
              {loading ? 'Analyzing...' : 'Analyze Headers'}
            </ActionButton>

            <ActionButton
              variant="secondary"
              icon={<Trash2 size={16} />}
              onClick={clear}
            >
              Clear
            </ActionButton>
          </div>

          <p className="text-xs text-text-secondary">
            Only response headers exposed by the browser through CORS can be
            inspected.
          </p>
        </section>

        {error && <FeedbackMessage variant="error">{error}</FeedbackMessage>}

        {result && (
          <div className="space-y-5">
            <div className="space-y-1">
              <h2 className="text-sm font-semibold text-text-primary">
                Response Information
              </h2>
              <p className="break-all text-xs text-text-secondary">
                {result.url}
              </p>
              <p className="text-sm text-text-primary">
                {result.statusCode} {result.statusText}
              </p>
            </div>

            <HeaderSummary result={result} />

            <section className="space-y-3">
              <h2 className="text-sm font-semibold text-text-primary">
                Security Headers
              </h2>
              <HeaderAnalysisList
                analysis={result.analysis}
                category="security"
              />
            </section>

            <section className="space-y-3">
              <h2 className="text-sm font-semibold text-text-primary">
                Cache Headers
              </h2>
              <HeaderAnalysisList analysis={result.analysis} category="cache" />
            </section>

            <section className="space-y-3">
              <h2 className="text-sm font-semibold text-text-primary">
                CORS Headers
              </h2>
              <HeaderAnalysisList analysis={result.analysis} category="cors" />
            </section>

            <section className="space-y-3">
              <h2 className="text-sm font-semibold text-text-primary">
                All Accessible Response Headers
              </h2>
              <HeaderAnalysisList
                analysis={result.analysis}
                category="general"
              />
            </section>
          </div>
        )}
      </div>
    </AppLayout>
  );
};

export default HttpHeadersAnalyzer;
