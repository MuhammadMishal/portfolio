import {
  Atom,
  Braces,
  Coffee,
  Database,
  FileCode2,
  GitBranch,
  Hexagon,
  Layers,
  Network,
  Palette,
  Send,
  Server,
  SquareTerminal,
  Table2,
  Waypoints,
  Wind,
  Wrench,
  CodeXml,
  Leaf,
  Snail,
  Cpu,
} from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import type { SkillCategory } from "@/types";

/**
 * Add, remove or reorder skills here — the Skills section updates automatically.
 * No percentages on purpose: this is a list of tools I use and keep growing with.
 */
export const skillCategories: readonly SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    description: "Interfaces that are fast, accessible and a pleasure to use.",
    icon: Layers,
    accent: "blue",
    skills: [
      { name: "HTML5", icon: CodeXml },
      { name: "CSS3", icon: Palette },
      { name: "JavaScript", icon: Braces },
      { name: "React.js", icon: Atom },
      { name: "TypeScript", icon: FileCode2 },
      { name: "Tailwind CSS", icon: Wind },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    description: "Server-side logic and APIs.",
    icon: Server,
    accent: "violet",
    skills: [
      { name: "Node.js", icon: Hexagon },
      { name: "Express.js", icon: Waypoints },
      { name: "REST APIs", icon: Network },
    ],
  },
  {
    id: "database",
    title: "Database",
    description: "Storing and querying data.",
    icon: Database,
    accent: "cyan",
    skills: [
      { name: "MongoDB", icon: Leaf },
      { name: "MySQL", icon: Table2 },
    ],
  },
  {
    id: "languages",
    title: "Programming Languages",
    description: "Different languages, different ways of thinking.",
    icon: Cpu,
    accent: "blue",
    skills: [
      { name: "JavaScript", icon: Braces },
      { name: "Python", icon: Snail },
      { name: "Java", icon: Coffee },
    ],
  },
  {
    id: "tools",
    title: "Tools",
    description: "My everyday workflow.",
    icon: Wrench,
    accent: "violet",
    skills: [
      { name: "Git", icon: GitBranch },
      { name: "GitHub", icon: GithubIcon },
      { name: "VS Code", icon: SquareTerminal },
      { name: "Postman", icon: Send },
    ],
  },
];
