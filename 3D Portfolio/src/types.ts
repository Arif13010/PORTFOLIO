export interface ProjectStats {
  label: string;
  value: string;
}

export interface ProjectLink {
  label: string;
  url: string;
  kind: "github" | "live" | "apk";
}

export interface Project {
  id: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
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
