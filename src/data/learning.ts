import { Binary, Coffee, Layers, Snail, Swords, Atom } from "lucide-react";
import type { LearningItem } from "@/types";

/** Update `status` as you progress. Statuses are deliberately modest and honest. */
export const learningItems: readonly LearningItem[] = [
  {
    title: "MERN Stack Development",
    description:
      "Learning how MongoDB, Express, React and Node.js fit together to ship complete full stack applications.",
    status: "In progress",
    icon: Layers,
  },
  {
    title: "Advanced React & TypeScript",
    description:
      "Going deeper into component patterns, hooks, state management and type-safe code.",
    status: "In progress",
    icon: Atom,
  },
  {
    title: "Python Programming",
    description:
      "Exploring Python's syntax and ecosystem for scripting, problem-solving and automation.",
    status: "Exploring",
    icon: Snail,
  },
  {
    title: "Java Programming",
    description:
      "Learning object-oriented design and the fundamentals that make Java a staple of software engineering.",
    status: "Exploring",
    icon: Coffee,
  },
  {
    title: "Data Structures & Algorithms",
    description:
      "Building the foundation for efficient solutions: arrays, trees, graphs, sorting and complexity analysis.",
    status: "In progress",
    icon: Binary,
  },
  {
    title: "Competitive Programming",
    description:
      "Practicing timed problem-solving on online judges to sharpen speed, accuracy and pattern recognition.",
    status: "Just starting",
    icon: Swords,
  },
];
