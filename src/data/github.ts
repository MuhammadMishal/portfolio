import type { FeaturedRepoPlaceholder } from "@/types";

/** Shown until a GitHub username is set in `data/profile.ts`. */
export const featuredRepoPlaceholders: readonly FeaturedRepoPlaceholder[] = [
  { id: "repo-1", hint: "Your best project repository" },
  { id: "repo-2", hint: "A learning or practice repository" },
  { id: "repo-3", hint: "Competitive programming solutions" },
];

/** How many repositories to show once a username is connected. */
export const FEATURED_REPO_COUNT = 4;
