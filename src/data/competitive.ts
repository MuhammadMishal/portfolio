import { ChefHat, ChartNoAxesColumn, Code2, Crosshair } from "lucide-react";
import type { CompetitivePlatform } from "@/types";

/**
 * Fill in your real values when you have them. `null` renders as "Not set yet".
 * Never add numbers you haven't earned — empty is fine.
 */
const u = "Muhammad_Mishal";
export const competitivePlatforms: readonly CompetitivePlatform[] = [
  {
    id: "codeforces",
    name: "Codeforces",
    tagline: "Rated contests & problemset",
    icon: ChartNoAxesColumn,
    accent: "blue",
    homeUrl: "https://codeforces.com",
    profileUrl: (username) =>
      `https://codeforces.com/profile/${encodeURIComponent(username)}`,
    username: "Muhammad_Mishal",
    rating: null,
    problemsSolved: null,
    currentRank: null,
  },
  {
    id: "leetcode",
    name: "LeetCode",
    tagline: "Interview-style practice",
    icon: Code2,
    accent: "violet",
    homeUrl: "https://leetcode.com",
    profileUrl: (u) => `https://leetcode.com/u/${encodeURIComponent(u)}`,
    username: null,
    rating: null,
    problemsSolved: null,
    currentRank: null,
  },
  {
    id: "codechef",
    name: "CodeChef",
    tagline: "Long & short contests",
    icon: ChefHat,
    accent: "cyan",
    homeUrl: "https://www.codechef.com",
    profileUrl: (u) =>
      `https://www.codechef.com/users/${encodeURIComponent(u)}`,
    username: null,
    rating: null,
    problemsSolved: null,
    currentRank: null,
  },
  {
    id: "atcoder",
    name: "AtCoder",
    tagline: "Clean, algorithm-focused rounds",
    icon: Crosshair,
    accent: "blue",
    homeUrl: "https://atcoder.jp",
    profileUrl: (u) => `https://atcoder.jp/users/${encodeURIComponent(u)}`,
    username: null,
    rating: null,
    problemsSolved: null,
    currentRank: null,
  },
];
