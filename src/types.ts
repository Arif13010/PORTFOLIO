export interface ProjectStats {
  label: string;
  value: string;
}

export interface ProjectLink {
  label: string;
  url: string;
  kind: "github" | "live" | "apk";
}

export type ProjectFilterGroup = "all" | "mobile" | "web";

export interface ProjectMediaItem {
  label: string;
  src: string;
  alt: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  filterGroup: Exclude<ProjectFilterGroup, "all">;
  plainSummary: string;
  tagline: string;
  impactBadge: string;
  description: string;
  challenge: string;
  image?: string;
  imageAlt?: string;
  gallery?: ProjectMediaItem[];
  video?: string;
  tech: string[];
  year: string;
  stats: ProjectStats[];
  longDescription: string;
  tradeOffs?: string;
  verification?: string;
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
  usedIn: string;
  description: string;
  tags: string[];
}

export interface MilestoneItem {
  id: string;
  period: string;
  roleOrTitle: string;
  organization: string;
  type: "Education" | "Shipped Product";
  summary: string;
  tags: string[];
}

export interface CoreModuleItem {
  id: string;
  name: string;
  repo: string;
  summary: string;
  url: string;
}
