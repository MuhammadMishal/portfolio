import type { ComponentType } from "react";

/** Any icon component that accepts a className (Lucide or custom SVG). */
export type IconComponent = ComponentType<{ className?: string; strokeWidth?: number }>;

export type Accent = "blue" | "violet" | "cyan";

export interface Profile {
  name: string;
  shortName: string;
  role: string;
  tagline: string;
  description: string;
  /** Leave empty until you add your real email. */
  email: string;
  /** Leave empty until you add your real GitHub username. */
  githubUsername: string;
  /** Full LinkedIn profile URL. Leave empty until you add it. */
  linkedinUrl: string;
  /** Path to a PDF inside /public (e.g. "/resume.pdf"). `null` = not uploaded yet. */
  resumeUrl: string | null;
  /** Imported image URL for your photo. `null` shows the placeholder. */
  profileImage: string | null;
  availability: string;
  interests: readonly string[];
}

export interface NavItem {
  label: string;
  shortLabel: string;
  href: string;
  /** Section ids that should highlight this nav item. */
  sectionIds: readonly string[];
}

export interface InfoItem {
  label: string;
  value: string;
  icon: IconComponent;
  /** Renders in a muted/italic style so it's obvious it still needs filling in. */
  placeholder?: boolean;
}

export interface Highlight {
  title: string;
  description: string;
  icon: IconComponent;
}

export interface Skill {
  name: string;
  icon: IconComponent;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  icon: IconComponent;
  accent: Accent;
  skills: readonly Skill[];
}

export type LearningStatus = "In progress" | "Exploring" | "Just starting";

export interface LearningItem {
  title: string;
  description: string;
  status: LearningStatus;
  icon: IconComponent;
}

export type ProjectStatus = "placeholder" | "in-progress" | "completed";
export type ThumbnailKind = "web" | "terminal" | "dashboard";

export interface Project {
  id: string;
  title: string;
  description: string;
  status: ProjectStatus;
  tech: readonly string[];
  accent: Accent;
  thumbnailKind: ThumbnailKind;
  /** Optional imported image. Falls back to a generated preview. */
  thumbnail?: string;
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
}

export interface CompetitivePlatform {
  id: string;
  name: string;
  tagline: string;
  icon: IconComponent;
  accent: Accent;
  homeUrl: string;
  profileUrl: (username: string) => string;
  username: string | null;
  rating: number | null;
  problemsSolved: number | null;
  currentRank: string | null;
}

export interface FeaturedRepoPlaceholder {
  id: string;
  hint: string;
}

export interface GithubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  updated_at: string;
}

export interface GithubUser {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
}

export type RequestStatus = "idle" | "loading" | "success" | "error";

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

export type SubmitStatus = "idle" | "submitting" | "success" | "error" | "unconfigured";
