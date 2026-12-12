import { useState } from "react";
import { motion } from "framer-motion";
import { ImagePlus } from "lucide-react";
import avatarPlaceholder from "@/assets/WhatsApp Image 2026-12-12 at 3.13.35 PM.jpeg";
import { profile } from "@/data/profile";
import { cn } from "@/utils/cn";

const chips = [
  { label: "MERN", className: "-left-3 top-[14%] sm:-left-8", delay: 0 },
  { label: "Python", className: "-right-2 top-[28%] sm:-right-8", delay: 0.8 },
  { label: "Java", className: "-left-2 bottom-[22%] sm:-left-10", delay: 1.4 },
  { label: "DSA", className: "-right-1 bottom-[10%] sm:-right-6", delay: 0.4 },
] as const;

/**
 * Profile image with a glowing animated border.
 * Shows a clearly-labelled placeholder until `profile.profileImage` is set.
 */
export function ProfileFrame() {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  const hasPhoto = Boolean(profile.profileImage) && !failed;
  const src = hasPhoto ? (profile.profileImage as string) : avatarPlaceholder;

  return (
    <div className="relative mx-auto w-full max-w-[340px] sm:max-w-sm">
      <div
        aria-hidden="true"
        className="absolute -inset-10 -z-10 rounded-full bg-accent-violet/20 blur-3xl"
      />

      <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] p-px">
        {/* spinning gradient border */}
        <div
          aria-hidden="true"
          className="absolute inset-0 overflow-hidden rounded-[2rem]"
        >
          <div className="animate-spin-slow absolute -inset-[60%] bg-[conic-gradient(from_0deg,transparent_0_55%,var(--c-blue)_75%,var(--c-violet)_88%,transparent_100%)]" />
        </div>

        <div className="relative h-full w-full overflow-hidden rounded-[calc(2rem-1px)] bg-surface">
          {hasPhoto && !loaded && (
            <div className="skeleton absolute inset-0" aria-hidden="true" />
          )}
          <img
            src={src}
            alt={
              hasPhoto
                ? `Portrait of ${profile.name}`
                : "Profile photo placeholder"
            }
            width={400}
            height={480}
            loading="eager"
            decoding="async"
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
            className={cn(
              "h-full w-full object-cover transition-opacity duration-700",
              hasPhoto && !loaded ? "opacity-0" : "opacity-100",
            )}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-t from-bg/70 via-transparent to-transparent"
          />
          {!hasPhoto && (
            <div className="absolute inset-x-4 bottom-4 flex items-center gap-2 rounded-xl border border-line bg-bg/60 px-3 py-2 text-xs text-muted backdrop-blur-md">
              <ImagePlus
                className="size-4 shrink-0 text-accent-blue"
                aria-hidden="true"
              />
              <span>Your photo goes here — see src/data/profile.ts</span>
            </div>
          )}
        </div>
      </div>

      {chips.map((chip) => (
        <motion.span
          key={chip.label}
          aria-hidden="true"
          className={cn(
            "glass absolute rounded-full px-3 py-1.5 font-mono text-xs text-fg shadow-lg shadow-black/20",
            chip.className,
          )}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
          transition={{
            opacity: { delay: 1 + chip.delay * 0.3, duration: 0.5 },
            scale: { delay: 1 + chip.delay * 0.3, duration: 0.5 },
            y: {
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: chip.delay,
            },
          }}
        >
          <span className="mr-1.5 inline-block size-1.5 rounded-full bg-accent-cyan align-middle" />
          {chip.label}
        </motion.span>
      ))}
    </div>
  );
}
