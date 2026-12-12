import { profile } from "@/data/profile";

export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <a
      href="#home"
      onClick={onClick}
      aria-label={`${profile.name} — back to top`}
      className="group flex items-center gap-2.5"
    >
      <span className="relative grid size-9 place-items-center rounded-xl border border-line-strong bg-surface font-display text-sm font-bold tracking-tight transition-transform duration-300 group-hover:rotate-[-6deg] group-hover:scale-105">
        <span className="text-gradient">{profile.shortName}</span>
        <span
          aria-hidden="true"
          className="absolute inset-0 -z-10 rounded-xl bg-accent-violet/30 opacity-0 blur-lg transition-opacity duration-300 group-hover:opacity-100"
        />
      </span>
      <span className="hidden font-display text-[15px] font-semibold tracking-tight text-fg sm:block">
        {profile.name}
      </span>
    </a>
  );
}
