export interface ProjectStats {
  label: string;
  value: string;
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
}

export interface ActiveSection {
  id: string;
  title: string;
  subtitle: string;
}
