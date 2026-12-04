import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import {
  Braces,
  ArrowRight,
  Binary,
  LinkIcon,
  Dices,
  CalendarClock,
  Palette,
  CaseSensitive,
  KeyRound,
  Regex,
  FileText,
  CodeXml,
  FileCode,
  Timer,
  FileCode2,
  Globe,
  Database,
  Code2,
  FileJson,
  BookOpen,
  ShieldCheck,
  PackageSearch,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import AppLayout from './AppLayout';
import { ToolSearch } from '@/shared/ToolSearch';
import { ToolPagination } from '@/shared/ToolPagination';

interface Tool {
  title: string;
  description: string;
  path: string;
  icon: LucideIcon;
}

const tools: Tool[] = [
  {
    title: 'API Request Builder',
    description: 'Build HTTP requests and inspect API responses.',
    path: '/api-request-builder',
    icon: Globe,
  },
  {
    title: 'Base64 Converter',
    description: 'Encode and decode Base64 text.',
    path: '/base64-converter',
    icon: Binary,
  },
  {
    title: 'Color Converter',
    description: 'Convert HEX colors to RGB and HSL.',
    path: '/color-converter',
    icon: Palette,
  },
  {
    title: 'Color Studio',
    description:
      'Build color palettes, preview website themes, and export CSS variables.',
    path: '/color-studio',
    icon: Palette,
  },
  {
    title: 'Cron Generator',
    description:
      'Generate and understand cron expressions for scheduled tasks.',
    path: '/cron-generator',
    icon: Timer,
  },
  {
    title: 'CSS Formatter',
    description: 'Format, minify, and validate CSS stylesheets.',
    path: '/css-formatter',
    icon: FileCode,
  },
  {
    title: 'CSS to SCSS Converter',
    description: 'Convert CSS into clean, nested SCSS syntax.',
    path: '/css-to-scss',
    icon: FileCode2,
  },
  {
    title: 'HTML Formatter',
    description: 'Format, minify, and validate HTML markup.',
    path: '/html-formatter',
    icon: CodeXml,
  },
  {
    title: 'HTML to JSX Converter',
    description:
      'Convert HTML markup into React-compatible JSX with automatic attribute conversion and formatting options.',
    path: '/html-to-jsx-converter',
    icon: Code2,
  },
  {
    title: 'HTTP Headers Analyzer',
    description:
      'Inspect HTTP response headers, security policies, caching directives, and CORS configuration.',
    path: '/http-headers-analyzer',
    icon: ShieldCheck,
  },
  {
    title: 'JSON Formatter',
    description: 'Format, validate and minify JSON.',
    path: '/json-formatter',
    icon: Braces,
  },
  {
    title: 'JSON Schema Generator',
    description: 'Generate JSON Schema automatically from JSON data.',
    path: '/json-schema-generator',
    icon: FileJson,
  },
  {
    title: 'JSON to TypeScript',
    description: 'Convert JSON data into TypeScript interfaces and types.',
    path: '/json-to-typescript',
    icon: FileCode2,
  },
  {
    title: 'JWT Decoder',
    description: 'Decode JWT headers, payloads, and inspect token claims.',
    path: '/jwt-decoder',
    icon: KeyRound,
  },
  {
    title: 'Markdown Previewer',
    description: 'Write Markdown and preview formatted content instantly.',
    path: '/markdown-previewer',
    icon: FileText,
  },
  {
    title: 'Mock Data Generator',
    description:
      'Generate realistic mock data in JSON, CSV, XML, YAML, SQL, and HTML formats.',
    path: '/json-mock-data-generator',
    icon: Code2,
  },
  {
    title: 'OpenAPI Viewer',
    description:
      'Explore OpenAPI specifications, endpoints, parameters, and responses.',
    path: '/openapi-viewer',
    icon: BookOpen,
  },
  {
    title: 'Password Generator',
    description: 'Generate secure passwords with customizable options.',
    path: '/password-generator',
    icon: KeyRound,
  },
  {
    title: 'Regex Tester',
    description:
      'Test regular expressions and inspect matches and capture groups.',
    path: '/regex-tester',
    icon: Regex,
  },
  {
    title: 'SQL Formatter',
    description:
      'Format, beautify, and minify SQL queries with customizable options.',
    path: '/sql-formatter',
    icon: Database,
  },
  {
    title: 'Text Case Converter',
    description: 'Transform text into different casing formats.',
    path: '/text-case-converter',
    icon: CaseSensitive,
  },
  {
    title: 'Timestamp Converter',
    description: 'Convert Unix timestamps and dates.',
    path: '/timestamp-converter',
    icon: CalendarClock,
  },
  {
    title: 'URL Encoder',
    description: 'Encode and decode URL components.',
    path: '/url-encoder',
    icon: LinkIcon,
  },
  {
    title: 'UUID Generator',
    description: 'Generate unique UUID v4 identifiers.',
    path: '/uuid-generator',
    icon: Dices,
  },
  {
    title: 'Dependency Analyzer',
    description:
      'Analyze project dependencies, filter packages, and export dependency reports.',
    path: '/dependency-analyzer',
    icon: PackageSearch,
  },
];

export default function HomePage() {
  const PAGE_SIZE = 4;

  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredTools = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return tools;

    return tools.filter(
      ({ title, description }) =>
        title.toLowerCase().includes(query) ||
        description.toLowerCase().includes(query),
    );
  }, [search]);

  const totalPages = Math.ceil(filteredTools.length / PAGE_SIZE);

  const paginatedTools = filteredTools.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setCurrentPage(1);
  };
  return (
    <AppLayout>
      <div className="mx-auto w-full min-w-0 max-w-5xl">
        <header className="space-y-2">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Your tools. One <span className="text-green-700">workspace</span>.
          </h2>

          <p className="max-w-xl text-sm leading-6 text-text-secondary sm:text-base">
            Your everyday developer utilities in one place.
          </p>
        </header>

        <div className="mt-6 sm:mt-8">
          <ToolSearch value={search} onChange={handleSearchChange} />
        </div>

        <div className="mt-6 space-y-2.5 sm:space-y-3">
          {paginatedTools.length > 0 ? (
            paginatedTools.map(({ title, description, path, icon: Icon }) => (
              <Link
                key={path}
                to={path}
                className="group flex min-w-0 items-center gap-3 rounded-lg p-3 transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:gap-4 sm:p-2"
              >
                <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-primary/8 text-primary transition-colors group-hover:bg-primary/[0.14] sm:size-10">
                  <Icon size={19} strokeWidth={1.8} />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="wrap-break-word text-sm font-medium transition-colors group-hover:text-primary sm:text-base">
                    {title}
                  </h3>

                  <p className="mt-1 wrap-break-word text-xs leading-5 text-text-secondary sm:text-sm">
                    {description}
                  </p>
                </div>

                <ArrowRight
                  size={16}
                  className="ml-1 shrink-0 text-text-muted transition-transform group-hover:translate-x-1"
                />
              </Link>
            ))
          ) : (
            <p className="py-8 text-center text-sm text-text-secondary">
              No tools found for "{search}".
            </p>
          )}
        </div>
      </div>
      <ToolPagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={filteredTools.length}
        pageSize={PAGE_SIZE}
        onPageChange={setCurrentPage}
      />
    </AppLayout>
  );
}
