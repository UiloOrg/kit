export interface Coverage {
  lines: number | null;
  statements: number | null;
  functions: number | null;
  branches: number | null;
}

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

export interface UnitStats {
  cases: number;
  passed: number;
  failed: number;
  skipped: number;
  verdict: 'pass' | 'fail' | 'skip';
}

export interface ComponentReport {
  category: string;
  name: string;
  label: string;
  kind?: 'component' | 'library';
  displayName: { en: string; zh: string };
  coverage: Coverage | null;
  unitCoverage: Coverage | null;
  verdict: 'pass' | 'fail' | 'skip';
  passed: number;
  failed: number;
  skipped: number;
  unit: UnitStats;
  pc: number;
  mobile: number;
  shots: number;
  thumbnail: string;
}

export interface ReportTotals {
  components: number;
  libraries: number;
  passed: number;
  failed: number;
  cases: number;
  unitCases: number;
  unitPassed: number;
  unitFailed: number;
  unitSkipped: number;
  e2ePassed: number;
  e2eFailed: number;
  pc: number;
  mobile: number;
  shots: number;
  coverage: Coverage;
  unitCoverage: Coverage;
}

export interface ReportIndex {
  runId: string;
  generatedAt: string;
  totals: ReportTotals;
  components: ComponentReport[];
}

export interface Report extends ComponentReport {
  runId: string;
  generatedAt: string;
  cases: Case[];
  unitCases: Case[];
}
