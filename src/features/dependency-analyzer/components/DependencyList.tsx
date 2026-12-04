import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import type { Dependency, DependencyType } from '../dependency.types';

interface DependencyListProps {
  dependencies: Dependency[];
}

type DependencyFilter = 'all' | DependencyType;

const FILTER_OPTIONS: { label: string; value: DependencyFilter }[] = [
  { label: 'All', value: 'all' },
  { label: 'Production', value: 'production' },
  { label: 'Development', value: 'development' },
  { label: 'Peer', value: 'peer' },
  { label: 'Optional', value: 'optional' },
];

export default function DependencyList({ dependencies }: DependencyListProps) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<DependencyFilter>('all');

  const filteredDependencies = useMemo(() => {
    const query = search.trim().toLowerCase();

    return dependencies.filter((dependency) => {
      const matchesSearch =
        dependency.name.toLowerCase().includes(query) ||
        dependency.version.toLowerCase().includes(query);

      const matchesFilter = filter === 'all' || dependency.type === filter;

      return matchesSearch && matchesFilter;
    });
  }, [dependencies, search, filter]);

  return (
    <section className="w-full space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-base font-semibold text-text">
          Dependencies
          <span className="ml-2 text-xs font-normal text-text-secondary">
            ({filteredDependencies.length})
          </span>
        </h2>

        <div className="relative w-full sm:max-w-xs">
          <Search
            size={15}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary"
          />

          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search packages..."
            aria-label="Search dependencies"
            className="h-9 w-full border-b border-border bg-transparent pl-9 pr-3 text-sm text-text outline-none placeholder:text-text-secondary focus:border-primary"
          />
        </div>
      </div>

      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filter dependencies"
      >
        {FILTER_OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => setFilter(option.value)}
            aria-pressed={filter === option.value}
            className={`min-h-8 px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
              filter === option.value
                ? 'bg-primary text-white'
                : 'bg-input text-text-secondary hover:text-text'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      {filteredDependencies.length === 0 ? (
        <p className="py-8 text-center text-sm text-text-secondary">
          No dependencies found.
        </p>
      ) : (
        <div className="max-h-120 overflow-auto">
          <table className="w-full text-left text-sm">
            <thead className="sticky top-0 bg-background text-xs text-text-secondary">
              <tr>
                <th className="px-3 py-3 font-medium">Package</th>
                <th className="px-3 py-3 font-medium">Version</th>
                <th className="px-3 py-3 font-medium">Type</th>
              </tr>
            </thead>

            <tbody>
              {filteredDependencies.map((dependency) => (
                <tr
                  key={`${dependency.type}-${dependency.name}`}
                  className="border-t border-border"
                >
                  <td className="max-w-55 truncate px-3 py-3 font-medium text-text">
                    {dependency.name}
                  </td>

                  <td className="whitespace-nowrap px-3 py-3 font-mono text-xs text-text-secondary">
                    {dependency.version}
                  </td>

                  <td className="whitespace-nowrap px-3 py-3 text-xs capitalize text-text-secondary">
                    {dependency.type}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
