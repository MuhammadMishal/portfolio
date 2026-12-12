import {
  Code2,
  Compass,
  GraduationCap,
  Layers,
  MapPin,
  Puzzle,
  Rocket,
  Sparkles,
  Target,
  Terminal,
} from "lucide-react";
import type { Highlight, InfoItem } from "@/types";

export const aboutParagraphs: readonly string[] = [
  "I'm Muhammad Mishal, an aspiring software developer who fell for programming the moment a few lines of code turned into something I could actually see and use. Since then, building for the web has been the thing I keep coming back to.",
  "Right now I'm learning the MERN stack — MongoDB, Express, React and Node — and pairing it with TypeScript to write code that's easier to reason about. Alongside that, I'm exploring Python and Java to understand different ways of thinking about problems.",
  "I've also started competitive programming, which is sharpening how I solve problems: break it down, find the pattern, write the simplest thing that works. I care about solid software engineering fundamentals, and I learn best by building real-world projects one iteration at a time.",
];

export const aboutHighlights: readonly Highlight[] = [
  {
    title: "Passion for programming",
    description: "Curious by default — I enjoy figuring out how things work and then building them.",
    icon: Sparkles,
  },
  {
    title: "Learning the MERN stack",
    description: "Working toward building complete full stack applications end to end.",
    icon: Layers,
  },
  {
    title: "Exploring Python & Java",
    description: "Picking up more than one language to widen how I approach problems.",
    icon: Code2,
  },
  {
    title: "Starting competitive programming",
    description: "Practicing algorithms and data structures under real constraints.",
    icon: Target,
  },
  {
    title: "Problem-solving mindset",
    description: "Interested in software engineering and clean, maintainable solutions.",
    icon: Puzzle,
  },
  {
    title: "Continuous learning",
    description: "Building real-world projects to turn what I learn into experience.",
    icon: Rocket,
  },
];

/** Edit the values below. Items flagged `placeholder` are shown muted until you fill them. */
export const developerInfo: readonly InfoItem[] = [
  { label: "Name", value: "Muhammad Mishal", icon: Terminal },
  { label: "Role", value: "Aspiring Software Developer", icon: Code2 },
  { label: "Focus", value: "Full Stack · MERN · Python · Java", icon: Compass },
  { label: "Location", value: "Add your city / country", icon: MapPin, placeholder: true },
  { label: "Education", value: "Add your degree / institution", icon: GraduationCap, placeholder: true },
];
