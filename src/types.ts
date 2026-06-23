export interface Metric {
  value: string;
  label: string;
  description: string;
}

export interface ResearchData {
  qualitative: string[];
  quantitative: string[];
  insights: string[];
}

export interface ProcessStep {
  phase: 'discover' | 'define' | 'develop' | 'deliver';
  title: string;
  description: string;
  activities: string[];
  deliverables: string[];
}

export interface CaseStudy {
  id: string;
  title: string;
  subtitle: string;
  client: string;
  role: string;
  duration: string;
  mainMetrics: Metric[];
  context: string;
  challenge: string;
  research: ResearchData;
  strategy: string;
  execution: {
    title: string;
    description: string;
    points: string[];
  }[];
  results: {
    text: string;
    metrics: Metric[];
  };
  learning: string;
}

export interface ProjectCard {
  id: string;
  title: string;
  tagline: string;
  category: string;
  imageUrl: string;
  metricsSummary: string;
  tags: string[];
  caseStudy: CaseStudy;
}
