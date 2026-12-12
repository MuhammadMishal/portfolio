import type { NavItem } from "@/types";

export const navItems: readonly NavItem[] = [
  { label: "Home", shortLabel: "Home", href: "#home", sectionIds: ["home"] },
  { label: "About", shortLabel: "About", href: "#about", sectionIds: ["about"] },
  { label: "Skills", shortLabel: "Skills", href: "#skills", sectionIds: ["skills", "learning"] },
  { label: "Projects", shortLabel: "Projects", href: "#projects", sectionIds: ["projects"] },
  {
    label: "Competitive Programming",
    shortLabel: "Competitive",
    href: "#competitive",
    sectionIds: ["competitive", "github"],
  },
  { label: "Contact", shortLabel: "Contact", href: "#contact", sectionIds: ["contact"] },
];

/** Every section id on the page, in order. Used by the scroll-spy. */
export const sectionIds: readonly string[] = [
  "home",
  "about",
  "skills",
  "learning",
  "projects",
  "competitive",
  "github",
  "contact",
];
