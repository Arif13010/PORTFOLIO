export interface ProjectStats {
  label: string;
  value: string;
}

export interface ProjectLink {
  label: string;
  url: string;
  kind: "github" | "live" | "apk";
}

export type ProjectFilterGroup = "all" | "ai" | "mobile" | "web";

export interface Project {
  id: string;
  title: string;
  category: string;
  filterGroup: Exclude<ProjectFilterGroup, "all">;
  tagline: string;
  impactBadge: string;
  description: string;
  challenge: string;
  tech: string[];
  year: string;
  nodePosition: [number, number, number];
  color: string;
  stats: ProjectStats[];
  longDescription: string;
  highlights: string[];
  links?: ProjectLink[];
}

export interface ActiveSection {
  id: string;
  label: string;
  title: string;
  subtitle: string;
}

export interface SkillPillar {
  id: string;
  title: string;
  description: string;
  accent: string;
  tags: string[];
}

export interface MilestoneItem {
  id: string;
  period: string;
  roleOrTitle: string;
  organization: string;
  type: "Education" | "Shipped Product" | "AI Engineering";
  summary: string;
  tags: string[];
}

export interface ValueProp {
  id: string;
  title: string;
  metric: string;
  description: string;
  accent: "sky" | "indigo" | "emerald";
}
