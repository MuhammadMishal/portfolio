import { profile } from "@/data/profile";

export const hasGithub = profile.githubUsername.trim().length > 0;
export const hasLinkedin = profile.linkedinUrl.trim().length > 0;
export const hasEmail = profile.email.trim().length > 0;

/** Falls back to the platform home page until a real handle is configured. */
export const githubUrl = hasGithub
  ? `https://github.com/${encodeURIComponent(profile.githubUsername.trim())}`
  : "https://github.com";

export const linkedinUrl = hasLinkedin ? profile.linkedinUrl.trim() : "https://www.linkedin.com";

export const EMAIL_PLACEHOLDER = "your.email@example.com";
export const displayEmail = hasEmail ? profile.email.trim() : EMAIL_PLACEHOLDER;
export const mailtoUrl = hasEmail ? `mailto:${profile.email.trim()}` : undefined;

export function buildMailto(to: string, subject: string, body: string): string {
  const params = new URLSearchParams({ subject, body });
  return `mailto:${to}?${params.toString().replace(/\+/g, "%20")}`;
}
