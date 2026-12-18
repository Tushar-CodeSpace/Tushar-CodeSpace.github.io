export type DomainFocus = 'ALL' | 'IT' | 'ROBOTICS' | 'AUTOMATION';

export type ProjectCategory = 'ALL' | 'Systems & Native' | 'Robotics & PLC' | 'Cloud & DevOps';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'ALL'>;
  accent: 'sky' | 'amber' | 'emerald' | 'indigo';
  summary: string;
  fullDescription: string;
  tags: string[];
  features: string[];
  architecture: string[];
  metrics: ProjectMetric[];
  githubUrl: string;
  installCommand?: string;
}

export interface DisciplineItem {
  id: Exclude<DomainFocus, 'ALL'>;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  metricLabel: string;
  metricValue: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  location: string;
  domain: string;
  summaryPoints: string[];
  impactMetrics: string[];
  stack: string[];
}

export interface StackCategory {
  title: string;
  subtitle: string;
  items: { name: string; level: 'Core' | 'Production' | 'Proficient' }[];
}

export interface TelemetryNode {
  id: string;
  layer: Exclude<DomainFocus, 'ALL'>;
  name: string;
  protocol: string;
  latencyMs: number;
  status: string;
  note: string;
}
