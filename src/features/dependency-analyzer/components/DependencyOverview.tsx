import { Box, Code2, Package, Puzzle } from 'lucide-react';
import type { DependencyAnalysis } from '../dependency.types';

interface DependencyOverviewProps {
  analysis: DependencyAnalysis;
}

export default function DependencyOverview({
  analysis,
}: DependencyOverviewProps) {
  const stats = [
    {
      label: 'Total Dependencies',
      value: analysis.totalDependencies,
      icon: Package,
    },
    {
      label: 'Production',
      value: analysis.productionCount,
      icon: Box,
    },
    {
      label: 'Development',
      value: analysis.developmentCount,
      icon: Code2,
    },
    {
      label: 'Peer & Optional',
      value: analysis.peerCount + analysis.optionalCount,
      icon: Puzzle,
    },
  ];

  return (
    <section className="w-full space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-semibold text-text">
            {analysis.packageName}
          </h2>
          <p className="text-xs text-text-secondary">
            Project version: {analysis.packageVersion}
          </p>
        </div>

        <span className="text-xs text-text-secondary">
          {analysis.totalDependencies} dependencies
        </span>
      </div>

      <div className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
        {stats.map(({ label, value, icon: Icon }) => (
          <div key={label} className="min-w-0 space-y-2">
            <div className="flex items-center gap-2 text-text-secondary">
              <Icon size={15} />
              <span className="text-xs">{label}</span>
            </div>

            <p className="text-2xl font-semibold tabular-nums text-text">
              {value}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
