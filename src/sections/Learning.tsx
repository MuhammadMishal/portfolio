import { motion } from "framer-motion";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { learningItems } from "@/data/learning";
import type { LearningStatus } from "@/types";
import { cn } from "@/utils/cn";

const statusStyles: Record<LearningStatus, string> = {
  "In progress": "border-accent-blue/30 bg-accent-blue/10 text-accent-blue",
  Exploring: "border-accent-violet/30 bg-accent-violet/10 text-accent-violet",
  "Just starting": "border-accent-cyan/30 bg-accent-cyan/10 text-accent-cyan",
};

export function Learning() {
  return (
    <Section id="learning" labelledBy="learning-title" className="pt-0 sm:pt-0">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="learning-title"
            index="03"
            eyebrow="Learning Journey"
            title="Currently Learning & Exploring"
            description="The journey is ongoing. Here's what I'm focused on right now — it changes as I grow."
          />
        </div>

        <ol className="relative space-y-4 pl-8 sm:pl-10">
          {/* timeline rail */}
          <motion.span
            aria-hidden="true"
            className="absolute bottom-3 left-[11px] top-3 w-px origin-top bg-linear-to-b from-accent-blue via-accent-violet to-transparent sm:left-[15px]"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 1.4, ease: "easeOut" }}
          />

          {learningItems.map(({ title, description, status, icon: Icon }, i) => (
            <li key={title} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-8 top-6 grid size-[23px] place-items-center rounded-full border border-line-strong bg-bg sm:-left-10 sm:size-[31px]"
              >
                <span className="size-2 rounded-full bg-accent-blue shadow-[0_0_12px_var(--c-blue)] sm:size-2.5" />
              </span>

              <Reveal delay={0.04}>
                <motion.div
                  whileHover={{ x: 6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 24 }}
                  className="group rounded-2xl border border-line bg-surface/60 p-5 transition-colors hover:border-line-strong sm:p-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <Icon
                        className="size-5 text-subtle transition-colors group-hover:text-accent-blue"
                        aria-hidden="true"
                      />
                      <h3 className="font-display text-lg font-semibold tracking-tight sm:text-xl">{title}</h3>
                    </div>
                    <span className="font-mono text-xs text-subtle" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">{description}</p>
                  <span
                    className={cn(
                      "mt-4 inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[11px]",
                      statusStyles[status],
                    )}
                  >
                    {status}
                  </span>
                </motion.div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
