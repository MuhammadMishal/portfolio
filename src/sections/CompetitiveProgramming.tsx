import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { SpotlightCard } from "@/components/SpotlightCard";
import { competitivePlatforms } from "@/data/competitive";
import type { Accent, CompetitivePlatform } from "@/types";
import { cn } from "@/utils/cn";

const accentText: Record<Accent, string> = {
  blue: "text-accent-blue",
  violet: "text-accent-violet",
  cyan: "text-accent-cyan",
};
const accentBg: Record<Accent, string> = {
  blue: "bg-accent-blue/10 border-accent-blue/25",
  violet: "bg-accent-violet/10 border-accent-violet/25",
  cyan: "bg-accent-cyan/10 border-accent-cyan/25",
};

function Stat({ label, value }: { label: string; value: string | number | null }) {
  const isSet = value !== null && value !== "";
  return (
    <div className="rounded-xl border border-line bg-bg/50 px-3 py-3">
      <dt className="font-mono text-[10px] uppercase tracking-widest text-subtle">{label}</dt>
      <dd className={cn("mt-1.5 truncate font-display text-lg font-semibold", isSet ? "text-fg" : "text-subtle/70")}>
        {isSet ? value : "—"}
        {!isSet && <span className="sr-only">not set yet</span>}
      </dd>
    </div>
  );
}

function PlatformCard({ platform, index }: { platform: CompetitivePlatform; index: number }) {
  const { icon: Icon, name, tagline, accent, username, rating, problemsSolved, currentRank } = platform;
  const href = username ? platform.profileUrl(username) : platform.homeUrl;

  return (
    <Reveal delay={(index % 2) * 0.08}>
      <SpotlightCard className="h-full p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <span className={cn("grid size-11 place-items-center rounded-xl border", accentBg[accent])}>
              <Icon className={cn("size-5", accentText[accent])} aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-xl font-semibold tracking-tight">{name}</h3>
              <p className="text-sm text-muted">{tagline}</p>
            </div>
          </div>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={username ? `Open ${name} profile for ${username}` : `Visit ${name}`}
            className="grid size-9 shrink-0 place-items-center rounded-full border border-line text-muted transition-all hover:-translate-y-0.5 hover:border-line-strong hover:text-fg"
          >
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-5 flex items-center gap-2 font-mono text-sm">
          <span className="text-subtle">@</span>
          {username ? (
            <span className="text-fg">{username}</span>
          ) : (
            <span className="italic text-subtle">username not set</span>
          )}
        </div>

        <dl className="mt-4 grid grid-cols-3 gap-2.5">
          <Stat label="Rating" value={rating} />
          <Stat label="Solved" value={problemsSolved} />
          <Stat label="Rank" value={currentRank} />
        </dl>
      </SpotlightCard>
    </Reveal>
  );
}

export function CompetitiveProgramming() {
  return (
    <Section id="competitive" labelledBy="cp-title" className="pt-0 sm:pt-0">
      <SectionHeading
        id="cp-title"
        index="05"
        eyebrow="Competitive Programming"
        title="Sharpening problem-solving, one contest at a time."
        description="I'm just getting started. Stats stay empty until I've earned real ones — nothing here is made up."
      />

      <div className="mt-14 grid gap-5 md:grid-cols-2">
        {competitivePlatforms.map((platform, i) => (
          <PlatformCard key={platform.id} platform={platform} index={i} />
        ))}
      </div>

      <Reveal delay={0.1}>
        <p className="mt-6 font-mono text-xs text-subtle">
          // edit usernames &amp; stats in <span className="text-muted">src/data/competitive.ts</span>
        </p>
      </Reveal>
    </Section>
  );
}
