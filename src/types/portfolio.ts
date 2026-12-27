export interface Profile {
  name: string;
  title: string;
  tagline: string;
  summary: string[];
}

export interface TechItem {
  name: string;
  icon: string;
}

export interface TechStackCategory {
  [category: string]: TechItem[];
}

export interface CaseStudy {
  problem: string;
  approach: string[];
  decisions: string[];
  note?: string;
}

export interface Project {
  title: string;
  slug?: string;
  description: string;
  bullets?: string[];
  tech: string[];
  featured?: boolean;
  github?: string;
  githubClient?: string;
  githubBackend?: string;
  githubFrontend?: string;
  demo?: string | null;
  videoEmbedUrl?: string;
  liveTable?: boolean;
  youtubeUrl?: string;
  caseStudy?: CaseStudy;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  bullets: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  description: string;
}

import { Variants } from "framer-motion";

export type AnimationVariants = Variants;

