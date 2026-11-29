import type { HeaderAnalysis, HeaderCategory } from '../http-headers.types';

interface HeaderAnalysisListProps {
  analysis: HeaderAnalysis[];
  category: HeaderCategory;
}

const HeaderAnalysisList = ({
  analysis,
  category,
}: HeaderAnalysisListProps) => {
  const filteredAnalysis = analysis.filter(
    (item) => item.category === category,
  );

  if (!filteredAnalysis.length) {
    return (
      <p className="text-sm text-text-secondary">
        No headers available in this category.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {filteredAnalysis.map((item) => (
        <div
          key={item.name}
          className="space-y-2 rounded-lg border border-border p-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="break-all text-sm font-medium text-text-primary">
              {item.name}
            </h3>

            <span
              className={`rounded-full px-2 py-1 text-xs font-medium ${
                item.status === 'present'
                  ? 'bg-green-500/10 text-green-600'
                  : item.status === 'missing'
                    ? 'bg-red-500/10 text-red-500'
                    : 'bg-yellow-500/10 text-yellow-600'
              }`}
            >
              {item.status}
            </span>
          </div>

          <p className="text-xs text-text-secondary">{item.description}</p>

          {item.value !== undefined && (
            <pre className="overflow-x-auto rounded-md bg-input p-2 text-xs text-text-primary">
              {item.value}
            </pre>
          )}

          {item.recommendation && (
            <p className="text-xs text-text-secondary">
              Recommendation: {item.recommendation}
            </p>
          )}
        </div>
      ))}
    </div>
  );
};

export default HeaderAnalysisList;
