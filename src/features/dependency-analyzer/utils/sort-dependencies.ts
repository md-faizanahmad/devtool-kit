import type { Dependency } from '../dependency.types';

export type DependencySortField = 'name' | 'version' | 'type';
export type SortDirection = 'asc' | 'desc';

export function sortDependencies(
  dependencies: Dependency[],
  field: DependencySortField,
  direction: SortDirection = 'asc',
): Dependency[] {
  return [...dependencies].sort((a, b) => {
    const result = a[field].localeCompare(b[field], undefined, {
      numeric: true,
      sensitivity: 'base',
    });

    return direction === 'asc' ? result : -result;
  });
}
