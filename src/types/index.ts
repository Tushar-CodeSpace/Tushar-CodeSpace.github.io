export type DomainFocus = 'ALL' | 'IT' | 'ROBOTICS' | 'AUTOMATION';

export type ProjectCategory = 'ALL' | 'SYSTEMS & GO' | 'ROBOTICS & PLC' | 'CLOUD & DEVOPS';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface StarkProject {
  id: string;
  code: string;
  title: string;
  category: Exclude<ProjectCategory, 'ALL'>;
  accent: 'cyan' | 'amber' | 'emerald' | 'sky';
  summary: string;
  fullDescription: string;
  tags: string[];
  features: string[];
  pipeline: string[];
  metrics: ProjectMetric[];
  githubUrl: string;
  liveCommand?: string;
  featured: boolean;
}

export interface TriadPillar {
  id: Exclude<DomainFocus, 'ALL'>;
  code: string;
  title: string;
  subtitle: string;
  accent: 'cyan' | 'amber' | 'emerald';
  description: string;
  capabilities: string[];
  telemetryLabel: string;
  telemetryValue: string;
}

export interface ServiceRecord {
  id: string;
  code: string;
  period: string;
  role: string;
  company: string;
  location: string;
  focusTag: string;
  bullets: string[];
  highlights: string[];
  stack: string[];
}

export interface ArsenalGroup {
  sector: string;
  code: string;
  accent: 'cyan' | 'amber' | 'emerald';
  items: { name: string; tier: 'CORE' | 'ACTIVE' | 'DEPLOYED' }[];
}

export interface DiagnosticTarget {
  node: string;
  domain: string;
  protocol: string;
  latency: string;
  status: 'ONLINE' | 'NOMINAL' | 'SECURED';
  detail: string;
}
