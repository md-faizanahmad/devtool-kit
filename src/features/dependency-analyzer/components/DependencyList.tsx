import { useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, Code2, Package, Search } from 'lucide-react';
import type { Dependency, DependencyType } from '../dependency.types';
import {
  sortDependencies,
  type DependencySortField,
  type SortDirection,
} from '../utils/sort-dependencies';
import { ToolPagination } from '@/shared/ToolPagination';

interface DependencyListProps {
  dependencies: Dependency[];
}

type DependencyFilter = 'all' | DependencyType;

const PAGE_SIZE = 10;

const FILTER_OPTIONS: { label: string; value: DependencyFilter }[] = [
  { label: 'All', value: 'all' },
  { label: 'Production', value: 'production' },
  { label: 'Development', value: 'development' },
  { label: 'Peer', value: 'peer' },
  { label: 'Optional', value: 'optional' },
];

const SORT_OPTIONS: { label: string; value: DependencySortField }[] = [
  { label: 'Name', value: 'name' },
  { label: 'Version', value: 'version' },
  { label: 'Type', value: 'type' },
];

const TYPE_STYLES: Record<DependencyType, string> = {
  production: 'bg-success/10 text-success',
  development: 'bg-primary/10 text-primary',
  peer: 'bg-warning/10 text-warning',
  optional: 'bg-input text-text-secondary',
};

export default function DependencyList({ dependencies }: DependencyListProps) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<DependencyFilter>('all');
  const [sortField, setSortField] = useState<DependencySortField>('name');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  const [currentPage, setCurrentPage] = useState(1);

  const filterCounts = useMemo(
    () => ({
      all: dependencies.length,
      production: dependencies.filter((item) => item.type === 'production')
        .length,
      development: dependencies.filter((item) => item.type === 'development')
        .length,
      peer: dependencies.filter((item) => item.type === 'peer').length,
      optional: dependencies.filter((item) => item.type === 'optional').length,
    }),
    [dependencies],
  );

  const filteredDependencies = useMemo(() => {
    const query = search.trim().toLowerCase();

    const filtered = dependencies.filter((dependency) => {
      const matchesSearch =
        dependency.name.toLowerCase().includes(query) ||
        dependency.version.toLowerCase().includes(query);

      const matchesFilter = filter === 'all' || dependency.type === filter;

      return matchesSearch && matchesFilter;
    });

    return sortDependencies(filtered, sortField, sortDirection);
  }, [dependencies, search, filter, sortField, sortDirection]);

  const totalPages = Math.ceil(filteredDependencies.length / PAGE_SIZE);
  const safeCurrentPage = Math.min(currentPage, Math.max(totalPages, 1));

  const paginatedDependencies = useMemo(() => {
    const startIndex = (safeCurrentPage - 1) * PAGE_SIZE;

    return filteredDependencies.slice(startIndex, startIndex + PAGE_SIZE);
  }, [filteredDependencies, safeCurrentPage]);

  const handleSearch = (value: string) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleFilter = (value: DependencyFilter) => {
    setFilter(value);
    setCurrentPage(1);
  };

  const handleSort = (value: DependencySortField) => {
    setSortField(value);
    setCurrentPage(1);
  };

  const toggleSortDirection = () => {
    setSortDirection((current) => (current === 'asc' ? 'desc' : 'asc'));
    setCurrentPage(1);
  };

  return (
    <section className="w-full space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Package size={18} className="text-primary" />
            <h2 className="text-base font-semibold text-text">Dependencies</h2>
            <span className="bg-input px-2 py-0.5 text-xs font-medium text-text-secondary">
              {filteredDependencies.length}
            </span>
          </div>

          <p className="mt-1 text-xs text-text-secondary">
            Browse, search, and organize project packages.
          </p>
        </div>

        {/* Search and sorting */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative w-full sm:w-56">
            <Search
              size={15}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary"
            />

            <input
              type="search"
              value={search}
              onChange={(event) => handleSearch(event.target.value)}
              placeholder="Search packages..."
              aria-label="Search dependencies"
              className="h-10 w-full border border-border bg-input pl-9 pr-3 text-sm text-text outline-none placeholder:text-text-secondary focus:border-primary"
            />
          </div>

          <div className="flex items-center gap-2">
            <label
              htmlFor="dependency-sort"
              className="shrink-0 text-xs text-text-secondary"
            >
              Sort:
            </label>

            <select
              id="dependency-sort"
              value={sortField}
              onChange={(event) =>
                handleSort(event.target.value as DependencySortField)
              }
              className="h-10 min-w-0 flex-1 border border-border bg-input px-2 text-xs text-text outline-none focus:border-primary sm:flex-none"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={toggleSortDirection}
              aria-label={`Sort ${sortDirection === 'asc' ? 'descending' : 'ascending'}`}
              title={`Sort ${sortDirection === 'asc' ? 'descending' : 'ascending'}`}
              className="flex h-10 w-10 shrink-0 items-center justify-center border border-border text-text-secondary transition-colors hover:bg-input hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {sortDirection === 'asc' ? (
                <ArrowUp size={15} />
              ) : (
                <ArrowDown size={15} />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="space-y-2">
        <p className="text-xs font-medium text-text-secondary">
          Filter by dependency type
        </p>

        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter dependencies"
        >
          {FILTER_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => handleFilter(option.value)}
              aria-pressed={filter === option.value}
              className={`inline-flex min-h-9 items-center gap-2 px-3 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                filter === option.value
                  ? 'bg-primary text-white'
                  : 'bg-input text-text-secondary hover:text-text'
              }`}
            >
              {option.label}
              <span
                className={
                  filter === option.value
                    ? 'text-white/80'
                    : 'text-text-secondary'
                }
              >
                {filterCounts[option.value]}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Dependency rows */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs text-text-secondary">
            {filteredDependencies.length === 0
              ? 'No packages to display'
              : `Showing ${(safeCurrentPage - 1) * PAGE_SIZE + 1}–${Math.min(
                  safeCurrentPage * PAGE_SIZE,
                  filteredDependencies.length,
                )} of ${filteredDependencies.length} packages`}
          </p>

          {(search || filter !== 'all') && (
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setFilter('all');
                setCurrentPage(1);
              }}
              className="text-xs font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Clear filters
            </button>
          )}
        </div>

        {paginatedDependencies.length === 0 ? (
          <div className="flex min-h-44 flex-col items-center justify-center gap-2 text-center">
            <Search size={22} className="text-text-secondary" />
            <p className="text-sm font-medium text-text">
              No dependencies found
            </p>
            <p className="text-xs text-text-secondary">
              Try another search term or change the selected filter.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {paginatedDependencies.map((dependency) => (
              <div
                key={`${dependency.type}-${dependency.name}`}
                className="flex min-w-0 items-center justify-between gap-3 py-3"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <Code2 size={16} className="shrink-0 text-text-secondary" />

                  <div className="min-w-0 space-y-1">
                    <p
                      className="truncate text-sm font-medium text-text"
                      title={dependency.name}
                    >
                      {dependency.name}
                    </p>

                    <p className="truncate font-mono text-xs text-text-secondary">
                      {dependency.version}
                    </p>
                  </div>
                </div>

                <span
                  className={`shrink-0 px-2 py-1 text-[11px] font-medium capitalize ${TYPE_STYLES[dependency.type]}`}
                >
                  {dependency.type}
                </span>
              </div>
            ))}
          </div>
        )}

        <ToolPagination
          currentPage={safeCurrentPage}
          totalPages={totalPages}
          totalItems={filteredDependencies.length}
          pageSize={PAGE_SIZE}
          onPageChange={setCurrentPage}
          ariaLabel="Dependency pagination"
        />
      </div>
    </section>
  );
}
