import type { Project } from "@/types";

/**
 * Manage every project from this one file.
 *
 *  - Replace the placeholder entries with real projects.
 *  - Add `liveUrl` / `repoUrl` only when real links exist (buttons stay disabled otherwise).
 *  - Set `status` to "in-progress" or "completed" honestly.
 *  - Optionally set `thumbnail` to an imported image; otherwise a generated preview is used.
 */
export const projects: readonly Project[] = [
  {
    id: "project-mern",
    title: "MERN Stack Application",
    description:
      "Placeholder for a full stack project built with MongoDB, Express, React and Node.js. Replace this text with a short summary of what the project does and why you built it.",
    status: "placeholder",
    tech: ["MongoDB", "Express.js", "React", "Node.js", "TypeScript"],
    accent: "blue",
    thumbnailKind: "web",
    featured: true,
  },
  {
    id: "project-python",
    title: "Python Project",
    description:
      "Placeholder for a Python project — a CLI tool, automation script or data utility. Describe the problem it solves.",
    status: "placeholder",
    tech: ["Python"],
    accent: "violet",
    thumbnailKind: "terminal",
  },
  {
    id: "project-dsa",
    title: "Algorithms & Problem-Solving Toolkit",
    description:
      "Placeholder for a Java or Python project around data structures and algorithms, such as a visualizer or solution archive.",
    status: "placeholder",
    tech: ["Java", "Data Structures", "Algorithms"],
    accent: "cyan",
    thumbnailKind: "dashboard",
  },
];
