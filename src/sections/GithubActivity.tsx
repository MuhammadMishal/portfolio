import { useState } from "react";
import { AlertCircle, ArrowUpRight, GitFork, RefreshCw, Star } from "lucide-react";
import { Button, ButtonLink } from "@/components/Button";
import { GithubIcon } from "@/components/BrandIcons";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { SpotlightCard } from "@/components/SpotlightCard";
import { FEATURED_REPO_COUNT, featuredRepoPlaceholders } from "@/data/github";
import { profile } from "@/data/profile";
import { useGithubData } from "@/hooks/useGithubData";
import type { GithubRepo } from "@/types";
import { githubUrl, hasGithub } from "@/utils/links";
import { cn } from "@/utils/cn";

function StatTile({ label, value, loading }: { label: string; value: number | null; loading: boolean }) {
  return (
    <div className="rounded-xl border border-line bg-bg/50 px-4 py-3.5">
      <dt className="font-mono text-[10px] uppercase tracking-widest text-subtle">{label}</dt>
      <dd className="mt-1.5 font-display text-2xl font-semibold">
        {loading ? (
          <span className="skeleton block h-7 w-12 rounded-md" aria-hidden="true" />
        ) : value !== null ? (
          value
        ) : (
          <span className="text-subtle/70">—</span>
        )}
        {loading && <span className="sr-only">loading</span>}
        {!loading && value === null && <span className="sr-only">not available</span>}
      </dd>
    </div>
  );
}

/** Empty contribution grid — deliberately uniform so it can't be mistaken for real activity. */
function ContributionPlaceholder() {
  return (
    <div className="relative overflow-hidden rounded-xl border border-dashed border-line-strong bg-bg/40 p-4">
      <div
        aria-hidden="true"
        className="grid grid-flow-col grid-rows-7 gap-[3px] opacity-70"
        style={{ gridTemplateColumns: "repeat(30, minmax(0, 1fr))" }}
      >
        {Array.from({ length: 30 * 7 }).map((_, i) => (
          <span key={i} className="aspect-square rounded-[3px] bg-fg/[0.06]" />
        ))}
      </div>
      <div className="absolute inset-0 grid place-items-center bg-linear-to-t from-surface/80 to-transparent px-4 text-center">
        <p className="max-w-xs rounded-lg bg-bg/80 px-3 py-2 text-xs text-muted backdrop-blur-sm">
          Contribution graph appears once a GitHub username is set in <span className="font-mono">src/data/profile.ts</span>.
        </p>
      </div>
    </div>
  );
}

function ContributionGraph({ username }: { username: string }) {
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  const src = `https://ghchart.rshah.org/6d6dff/${encodeURIComponent(username)}`;

  if (state === "error") {
    return (
      <p className="rounded-xl border border-line bg-bg/40 p-4 text-sm text-muted">
        The contribution graph couldn&apos;t be loaded right now.{" "}
        <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="text-accent-blue underline-offset-4 hover:underline">
          View it on GitHub
        </a>
        .
      </p>
    );
  }

  return (
    <div className="relative overflow-x-auto rounded-xl border border-line bg-bg/40 p-4">
      {state === "loading" && <div className="skeleton absolute inset-4 rounded-lg" aria-hidden="true" />}
      <img
        src={src}
        alt={`GitHub contribution graph for ${username}`}
        loading="lazy"
        onLoad={() => setState("ready")}
        onError={() => setState("error")}
        className={cn("min-w-[640px] transition-opacity duration-500", state === "ready" ? "opacity-100" : "opacity-0")}
      />
    </div>
  );
}

function RepoCard({ repo }: { repo: GithubRepo }) {
  return (
    <SpotlightCard className="h-full">
      <a
        href={repo.html_url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-full flex-col p-5 focus-visible:outline-offset-[-4px]"
      >
        <div className="flex items-start justify-between gap-3">
          <h4 className="truncate font-mono text-sm font-medium text-accent-blue">{repo.name}</h4>
          <ArrowUpRight className="size-4 shrink-0 text-subtle" aria-hidden="true" />
        </div>
        <p className="mt-2 line-clamp-2 flex-1 text-sm text-muted">
          {repo.description ?? "No description provided."}
        </p>
        <div className="mt-4 flex items-center gap-4 text-xs text-subtle">
          {repo.language && (
            <span className="flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-accent-violet" aria-hidden="true" />
              {repo.language}
            </span>
          )}
          <span className="flex items-center gap-1">
            <Star className="size-3.5" aria-hidden="true" />
            {repo.stargazers_count}
            <span className="sr-only"> stars</span>
          </span>
          <span className="flex items-center gap-1">
            <GitFork className="size-3.5" aria-hidden="true" />
            {repo.forks_count}
            <span className="sr-only"> forks</span>
          </span>
        </div>
      </a>
    </SpotlightCard>
  );
}

export function GithubActivity() {
  const { status, user, repos, error, retry } = useGithubData(profile.githubUsername.trim());
  const loading = status === "loading";

  const featured = [...repos]
    .filter((r) => !r.fork)
    .sort((a, b) => b.stargazers_count - a.stargazers_count || Date.parse(b.updated_at) - Date.parse(a.updated_at))
    .slice(0, FEATURED_REPO_COUNT);

  return (
    <Section id="github" labelledBy="github-title" className="pt-0 sm:pt-0">
      <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          id="github-title"
          index="06"
          eyebrow="GitHub Activity"
          title="Open source of my progress."
          description="My code, commits and experiments live on GitHub."
        />
        <Reveal delay={0.1}>
          <ButtonLink
            href={githubUrl}
            external
            variant="secondary"
            icon={<GithubIcon className="size-4" />}
            iconRight={<ArrowUpRight className="size-4" aria-hidden="true" />}
          >
            {hasGithub ? `@${profile.githubUsername}` : "Visit GitHub"}
          </ButtonLink>
        </Reveal>
      </div>

      {status === "error" && (
        <div role="alert" className="mt-10 flex flex-col gap-3 rounded-xl border border-danger/30 bg-danger/10 p-4 text-sm sm:flex-row sm:items-center sm:justify-between">
          <span className="flex items-start gap-2.5 text-fg">
            <AlertCircle className="mt-0.5 size-4 shrink-0 text-danger" aria-hidden="true" />
            {error}
          </span>
          <Button size="sm" variant="secondary" onClick={retry} icon={<RefreshCw className="size-3.5" aria-hidden="true" />}>
            Retry
          </Button>
        </div>
      )}

      <div className="mt-12 grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <div className="h-full rounded-2xl border border-line bg-surface/70 p-6">
            <h3 className="font-display text-lg font-semibold">GitHub statistics</h3>
            <p className="mt-1 text-sm text-muted">
              {hasGithub ? "Live from the public GitHub API." : "Real numbers appear once a username is connected."}
            </p>
            <dl className="mt-5 grid grid-cols-3 gap-2.5 lg:grid-cols-1 xl:grid-cols-3">
              <StatTile label="Repos" value={user?.public_repos ?? null} loading={loading} />
              <StatTile label="Followers" value={user?.followers ?? null} loading={loading} />
              <StatTile label="Following" value={user?.following ?? null} loading={loading} />
            </dl>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="h-full rounded-2xl border border-line bg-surface/70 p-6">
            <h3 className="font-display text-lg font-semibold">Contribution graph</h3>
            <p className="mb-5 mt-1 text-sm text-muted">Consistency over the past year.</p>
            {hasGithub ? <ContributionGraph username={profile.githubUsername.trim()} /> : <ContributionPlaceholder />}
          </div>
        </Reveal>
      </div>

      <Reveal>
        <h3 className="mb-5 mt-14 font-display text-xl font-semibold tracking-tight">Featured repositories</h3>
      </Reveal>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {loading &&
          Array.from({ length: FEATURED_REPO_COUNT }).map((_, i) => (
            <div key={i} className="skeleton h-36 rounded-2xl border border-line" aria-hidden="true" />
          ))}

        {status === "success" &&
          featured.map((repo, i) => (
            <Reveal key={repo.id} delay={i * 0.06}>
              <RepoCard repo={repo} />
            </Reveal>
          ))}

        {status === "success" && featured.length === 0 && (
          <p className="col-span-full rounded-xl border border-dashed border-line-strong p-6 text-sm text-muted">
            No public repositories to feature yet — they&apos;ll show up here automatically.
          </p>
        )}

        {status === "idle" &&
          featuredRepoPlaceholders.map((slot, i) => (
            <Reveal key={slot.id} delay={i * 0.06}>
              <div className="flex h-full min-h-36 flex-col justify-between rounded-2xl border border-dashed border-line-strong p-5">
                <div className="flex items-center gap-2 font-mono text-sm text-subtle">
                  <GithubIcon className="size-4" />
                  repository-name
                </div>
                <p className="mt-3 text-sm text-subtle">{slot.hint}</p>
              </div>
            </Reveal>
          ))}
      </div>
    </Section>
  );
}
