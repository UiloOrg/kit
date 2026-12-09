import type { Coverage } from './report-utils';

export interface Shot {
  name: string;
  src: string;
}

export interface Case {
  title: string;
  status: string;
  durationMs: number;
  file: string;
  line: number;
  error: string;
  stdout: string;
  stderr: string;
  annotations: string[];
  evidence: string;
  retries: number;
  shots: Shot[];
}

export interface ComponentReport {
  category: string;
  name: string;
  label: string;
  displayName: { en: string; zh: string };
  coverage: Coverage | null;
  verdict: 'pass' | 'fail' | 'skip';
  passed: number;
  failed: number;
  skipped: number;
  pc: number;
  mobile: number;
  shots: number;
  thumbnail: string;
}

export interface ReportIndex {
  runId: string;
  generatedAt: string;
  totals: {
    components: number;
    passed: number;
    failed: number;
    cases: number;
    pc: number;
    mobile: number;
    shots: number;
    coverage: Coverage;
  };
  components: ComponentReport[];
}

export interface Report {
  runId: string;
  generatedAt: string;
  category: string;
  name: string;
  label: string;
  displayName: { en: string; zh: string };
  coverage: Coverage | null;
  verdict: string;
  passed: number;
  failed: number;
  skipped: number;
  pc: number;
  mobile: number;
  shots: number;
  cases: Case[];
}
