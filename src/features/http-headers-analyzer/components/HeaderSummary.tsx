import type { HttpAnalysisResult } from '../http-headers.types';

interface HeaderSummaryProps {
  result: HttpAnalysisResult;
}

const HeaderSummary = ({ result }: HeaderSummaryProps) => {
  const securityHeaders = result.analysis.filter(
    (item) => item.category === 'security',
  );

  const missingHeaders = securityHeaders.filter(
    (item) => item.status === 'missing',
  ).length;

  const presentHeaders = securityHeaders.length - missingHeaders;

  const summaryItems = [
    {
      label: 'HTTP Status',
      value: result.statusCode ?? 'N/A',
    },
    {
      label: 'Total Headers',
      value: result.headers.length,
    },
    {
      label: 'Security Present',
      value: presentHeaders,
    },
    {
      label: 'Security Missing',
      value: missingHeaders,
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {summaryItems.map((item) => (
        <div
          key={item.label}
          className="rounded-lg border border-border bg-input p-3"
        >
          <p className="text-xs text-text-secondary">{item.label}</p>
          <p className="mt-1 text-xl font-semibold text-text-primary">
            {item.value}
          </p>
        </div>
      ))}
    </div>
  );
};

export default HeaderSummary;
