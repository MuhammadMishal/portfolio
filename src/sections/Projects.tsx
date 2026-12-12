import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Button, ButtonLink } from "@/components/Button";
import { GithubIcon } from "@/components/BrandIcons";
import { ProjectThumbnail } from "@/components/ProjectThumbnail";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { projects } from "@/data/projects";
import type { Project, ProjectStatus } from "@/types";
import { cn } from "@/utils/cn";

const statusLabel: Record<ProjectStatus, string> = {
  placeholder: "Placeholder",
  "in-progress": "In progress",
  completed: "Completed",
};

const statusStyle: Record<ProjectStatus, string> = {
  placeholder: "border-warn/30 bg-warn/10 text-warn",
  "in-progress": "border-accent-blue/30 bg-accent-blue/10 text-accent-blue",
  completed: "border-success/30 bg-success/10 text-success",
};

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      {project.liveUrl ? (
        <ButtonLink
          href={project.liveUrl}
          external
          size="sm"
          variant="primary"
          iconRight={<ArrowUpRight className="size-4" aria-hidden="true" />}
        >
          Live Demo
        </ButtonLink>
      ) : (
        <Button size="sm" variant="secondary" disabled title="No live demo available yet">
          Live Demo
          <span className="sr-only"> (not available yet)</span>
        </Button>
      )}
      {project.repoUrl ? (
        <ButtonLink
          href={project.repoUrl}
          external
          size="sm"
          variant="secondary"
          icon={<GithubIcon className="size-4" />}
        >
          GitHub Repository
        </ButtonLink>
      ) : (
        <Button size="sm" variant="secondary" disabled icon={<GithubIcon className="size-4" />} title="No repository linked yet">
          GitHub Repository
          <span className="sr-only"> (not available yet)</span>
        </Button>
      )}
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const wide = project.featured;

  return (
    <Reveal delay={(index % 2) * 0.08} className={cn(wide && "md:col-span-2")}>
      <motion.article
        whileHover={{ y: -6 }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
        aria-labelledby={`${project.id}-title`}
        className={cn(
          "group hairline h-full overflow-hidden rounded-2xl border border-line bg-surface/70 transition-colors hover:border-line-strong",
          wide && "md:grid md:grid-cols-[1.1fr_0.9fr]",
        )}
      >
        <ProjectThumbnail project={project} className={cn(wide && "md:h-full md:aspect-auto md:min-h-[320px]")} />

        <div className="flex flex-col p-6 sm:p-7">
          <div className="flex items-center gap-3">
            <span className={cn("rounded-full border px-2.5 py-0.5 font-mono text-[11px]", statusStyle[project.status])}>
              {statusLabel[project.status]}
            </span>
          </div>
          <h3 id={`${project.id}-title`} className="mt-4 font-display text-xl font-semibold tracking-tight sm:text-2xl">
            {project.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">{project.description}</p>

          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
            {project.tech.map((t) => (
              <li key={t} className="rounded-md border border-line bg-bg/60 px-2.5 py-1 font-mono text-xs text-muted">
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-auto">
            <ProjectLinks project={project} />
          </div>
        </div>
      </motion.article>
    </Reveal>
  );
}

export function Projects() {
  return (
    <Section id="projects" labelledBy="projects-title">
      <SectionHeading
        id="projects-title"
        index="04"
        eyebrow="Featured Projects"
        title="Things I'm building."
        description="These are placeholders for now — real projects will land here as I finish them. Everything is managed from a single data file."
      />

      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </Section>
  );
}
