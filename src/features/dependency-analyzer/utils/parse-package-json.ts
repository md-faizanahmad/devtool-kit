import type {
  Dependency,
  DependencyAnalysis,
  DependencyType,
  PackageJson,
} from '../dependency.types';

const DEPENDENCY_GROUPS: {
  key: keyof PackageJson;
  type: DependencyType;
}[] = [
  { key: 'dependencies', type: 'production' },
  { key: 'devDependencies', type: 'development' },
  { key: 'peerDependencies', type: 'peer' },
  { key: 'optionalDependencies', type: 'optional' },
];

export function parsePackageJson(content: string): DependencyAnalysis {
  let parsed: unknown;

  try {
    parsed = JSON.parse(content);
  } catch {
    throw new Error('Invalid JSON. Please upload a valid package.json file.');
  }

  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    throw new Error('The package.json content must be a JSON object.');
  }

  const packageJson = parsed as PackageJson;
  const dependencies: Dependency[] = [];

  for (const group of DEPENDENCY_GROUPS) {
    const entries = packageJson[group.key];

    if (entries === undefined) continue;

    if (
      typeof entries !== 'object' ||
      entries === null ||
      Array.isArray(entries)
    ) {
      throw new Error(`${group.key} must be an object.`);
    }

    for (const [name, version] of Object.entries(entries)) {
      if (typeof version !== 'string') {
        throw new Error(`Invalid version for dependency "${name}".`);
      }

      dependencies.push({
        name,
        version,
        type: group.type,
      });
    }
  }

  const countByType = (type: DependencyType) =>
    dependencies.filter((dependency) => dependency.type === type).length;

  return {
    packageName:
      typeof packageJson.name === 'string'
        ? packageJson.name
        : 'Unnamed project',
    packageVersion:
      typeof packageJson.version === 'string' ? packageJson.version : 'N/A',
    totalDependencies: dependencies.length,
    productionCount: countByType('production'),
    developmentCount: countByType('development'),
    peerCount: countByType('peer'),
    optionalCount: countByType('optional'),
    dependencies,
  };
}
