import { motion } from "framer-motion";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { SpotlightCard } from "@/components/SpotlightCard";
import { skillCategories } from "@/data/skills";
import type { Accent, SkillCategory } from "@/types";
import { cn } from "@/utils/cn";

const accentText: Record<Accent, string> = {
  blue: "text-accent-blue",
  violet: "text-accent-violet",
  cyan: "text-accent-cyan",
};
const accentGroupHover: Record<Accent, string> = {
  blue: "group-hover:text-accent-blue",
  violet: "group-hover:text-accent-violet",
  cyan: "group-hover:text-accent-cyan",
};
const accentBg: Record<Accent, string> = {
  blue: "bg-accent-blue/10 border-accent-blue/25",
  violet: "bg-accent-violet/10 border-accent-violet/25",
  cyan: "bg-accent-cyan/10 border-accent-cyan/25",
};

function CategoryCard({ category, index }: { category: SkillCategory; index: number }) {
  const { icon: Icon, title, description, skills, accent } = category;
  const wide = category.id === "frontend";

  return (
    <Reveal delay={(index % 3) * 0.08} className={cn(wide && "lg:col-span-2")}>
      <SpotlightCard className="h-full p-6 sm:p-7">
        <div className="flex items-start gap-4">
          <span className={cn("grid size-11 shrink-0 place-items-center rounded-xl border", accentBg[accent])}>
            <Icon className={cn("size-5", accentText[accent])} aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-display text-xl font-semibold tracking-tight">{title}</h3>
            <p className="mt-1 text-sm text-muted">{description}</p>
          </div>
        </div>

        <ul className={cn("mt-6 grid gap-2.5", wide ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-2")}>
          {skills.map(({ name, icon: SkillIcon }) => (
            <motion.li
              key={name}
              whileHover={{ y: -3 }}
              transition={{ type: "spring", stiffness: 400, damping: 22 }}
              className="group flex items-center gap-2.5 rounded-xl border border-line bg-bg/50 px-3 py-2.5 text-sm text-fg transition-colors hover:border-line-strong hover:bg-fg/[0.04]"
            >
              <SkillIcon
                className={cn(
                  "size-4 shrink-0 text-subtle transition-all duration-300 group-hover:scale-110",
                  accentGroupHover[accent],
                )}
                aria-hidden="true"
              />
              <span className="truncate">{name}</span>
            </motion.li>
          ))}
        </ul>
      </SpotlightCard>
    </Reveal>
  );
}

export function Skills() {
  return (
    <Section id="skills" labelledBy="skills-title">
      <SectionHeading
        id="skills-title"
        index="02"
        eyebrow="Technical Skills"
        title="The tools I build with."
        description="No inflated percentages — just the technologies I work with and keep growing in."
      />

      <div className="mt-14 grid gap-5 lg:grid-cols-3">
        {skillCategories.map((category, i) => (
          <CategoryCard key={category.id} category={category} index={i} />
        ))}
      </div>
    </Section>
  );
}
