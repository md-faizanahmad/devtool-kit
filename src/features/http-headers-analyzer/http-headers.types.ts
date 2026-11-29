export type HeaderCategory = 'security' | 'cache' | 'cors' | 'general';

export type HeaderStatus = 'present' | 'missing' | 'warning';

export interface HttpHeader {
  name: string;
  value: string;
}

export interface HeaderAnalysis {
  name: string;
  description: string;
  category: HeaderCategory;
  status: HeaderStatus;
  value?: string;
  recommendation?: string;
}

export interface HttpAnalysisResult {
  url: string;
  statusCode: number | null;
  statusText: string;
  headers: HttpHeader[];
  analysis: HeaderAnalysis[];
  error: string | null;
}
