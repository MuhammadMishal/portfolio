import { useState } from "react";
import type { Accent, Project } from "@/types";
import { cn } from "@/utils/cn";

const accentGradient: Record<Accent, string> = {
  blue: "from-accent-blue/35 via-accent-violet/15 to-transparent",
  violet: "from-accent-violet/35 via-accent-blue/15 to-transparent",
  cyan: "from-accent-cyan/30 via-accent-blue/15 to-transparent",
};

const accentBar: Record<Accent, string> = {
  blue: "bg-accent-blue/60",
  violet: "bg-accent-violet/60",
  cyan: "bg-accent-cyan/60",
};

function Dots() {
  return (
    <div className="flex gap-1.5" aria-hidden="true">
      <span className="size-2 rounded-full bg-fg/20" />
      <span className="size-2 rounded-full bg-fg/20" />
      <span className="size-2 rounded-full bg-fg/20" />
    </div>
  );
}

function WebPreview({ accent }: { accent: Accent }) {
  return (
    <div className="absolute inset-x-[10%] top-[14%] bottom-0 overflow-hidden rounded-t-xl border border-b-0 border-line-strong bg-bg/80 shadow-2xl">
      <div className="flex items-center gap-3 border-b border-line px-3 py-2">
        <Dots />
        <div className="h-2.5 flex-1 rounded-full bg-fg/10" />
      </div>
      <div className="space-y-3 p-4">
        <div className={cn("h-3 w-2/5 rounded-full", accentBar[accent])} />
        <div className="h-2 w-4/5 rounded-full bg-fg/10" />
        <div className="h-2 w-3/5 rounded-full bg-fg/10" />
        <div className="grid grid-cols-3 gap-2 pt-2">
          <div className="h-14 rounded-lg bg-fg/[0.06]" />
          <div className="h-14 rounded-lg bg-fg/[0.06]" />
          <div className="h-14 rounded-lg bg-fg/[0.06]" />
        </div>
      </div>
    </div>
  );
}

function TerminalPreview({ accent }: { accent: Accent }) {
  const widths = ["w-2/5", "w-3/5", "w-1/2", "w-4/5", "w-1/3"];
  return (
    <div className="absolute inset-x-[10%] top-[14%] bottom-0 overflow-hidden rounded-t-xl border border-b-0 border-line-strong bg-bg/85 font-mono shadow-2xl">
      <div className="flex items-center gap-3 border-b border-line px-3 py-2">
        <Dots />
        <span className="text-[10px] text-subtle">~/project</span>
      </div>
      <div className="space-y-2.5 p-4">
        {widths.map((w, i) => (
          <div key={i} className="flex items-center gap-2">
            <span className={cn("text-[10px]", i % 2 ? "text-subtle" : "text-accent-cyan")}>{i % 2 ? "›" : "$"}</span>
            <div className={cn("h-2 rounded-full", w, i === 0 ? accentBar[accent] : "bg-fg/10")} />
          </div>
        ))}
      </div>
    </div>
  );
}

function DashboardPreview({ accent }: { accent: Accent }) {
  const bars = [38, 62, 46, 78, 55, 90, 68];
  return (
    <div className="absolute inset-x-[10%] top-[14%] bottom-0 overflow-hidden rounded-t-xl border border-b-0 border-line-strong bg-bg/80 shadow-2xl">
      <div className="flex items-center gap-3 border-b border-line px-3 py-2">
        <Dots />
        <div className="h-2.5 w-1/3 rounded-full bg-fg/10" />
      </div>
      <div className="flex h-[calc(100%-2.25rem)] items-end gap-2 p-4">
        {bars.map((h, i) => (
          <div
            key={i}
            style={{ height: `${h}%` }}
            className={cn("flex-1 rounded-t-md", i === 5 ? accentBar[accent] : "bg-fg/10")}
          />
        ))}
      </div>
    </div>
  );
}

/** Uses the project's image if provided; otherwise a generated, clearly abstract preview. */
export function ProjectThumbnail({ project, className }: { project: Project; className?: string }) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(project.thumbnail) && !failed;

  return (
    <div
      className={cn(
        "relative aspect-[16/10] w-full overflow-hidden bg-elevated",
        className,
      )}
    >
      {showImage ? (
        <img
          src={project.thumbnail}
          alt={`${project.title} preview`}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      ) : (
        <>
          <div aria-hidden="true" className={cn("absolute inset-0 bg-linear-to-br", accentGradient[project.accent])} />
          <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-60" />
          <div aria-hidden="true" className="transition-transform duration-700 group-hover:-translate-y-1.5">
            {project.thumbnailKind === "web" && <WebPreview accent={project.accent} />}
            {project.thumbnailKind === "terminal" && <TerminalPreview accent={project.accent} />}
            {project.thumbnailKind === "dashboard" && <DashboardPreview accent={project.accent} />}
          </div>
        </>
      )}
    </div>
  );
}
