import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { aboutHighlights, aboutParagraphs, developerInfo } from "@/data/about";
import { cn } from "@/utils/cn";

export function About() {
  return (
    <Section id="about" labelledBy="about-title">
      <SectionHeading
        id="about-title"
        index="01"
        eyebrow="About"
        title="A developer in the making, building in public."
      />

      <div className="mt-14 grid gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
        <div className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
          {aboutParagraphs.map((p, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p>{p}</p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <aside aria-label="Developer information" className="glass overflow-hidden rounded-2xl">
            <div className="flex items-center gap-2 border-b border-line px-4 py-3">
              <span className="size-2.5 rounded-full bg-danger/70" aria-hidden="true" />
              <span className="size-2.5 rounded-full bg-warn/70" aria-hidden="true" />
              <span className="size-2.5 rounded-full bg-success/70" aria-hidden="true" />
              <span className="ml-2 font-mono text-xs text-subtle">developer.info</span>
            </div>
            <dl className="divide-y divide-line">
              {developerInfo.map(({ label, value, icon: Icon, placeholder }) => (
                <div key={label} className="flex items-start gap-3 px-4 py-3.5">
                  <Icon className="mt-0.5 size-4 shrink-0 text-accent-blue" aria-hidden="true" />
                  <div className="min-w-0">
                    <dt className="font-mono text-[11px] uppercase tracking-widest text-subtle">{label}</dt>
                    <dd className={cn("mt-0.5 text-sm", placeholder ? "italic text-subtle" : "text-fg")}>
                      {value}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </aside>
        </Reveal>
      </div>

      <ul className="mt-20 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {aboutHighlights.map(({ title, description, icon: Icon }, i) => (
          <li key={title}>
            <Reveal delay={(i % 3) * 0.08}>
              <div className="group border-t border-line pt-5 transition-colors duration-300 hover:border-accent-blue/60">
                <Icon
                  className="size-5 text-accent-blue transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110"
                  aria-hidden="true"
                />
                <h3 className="mt-4 font-display text-lg font-medium tracking-tight text-fg">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
