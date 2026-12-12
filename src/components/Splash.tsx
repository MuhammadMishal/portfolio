import { motion } from "framer-motion";
import { profile } from "@/data/profile";

/** Brief branded loading screen shown while the portfolio mounts. */
export function Splash() {
  return (
    <motion.div
      key="splash"
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.45, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] grid place-items-center bg-bg"
    >
      <div className="flex flex-col items-center gap-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="relative grid size-20 place-items-center rounded-2xl border border-line-strong bg-surface"
        >
          <span className="text-gradient font-display text-3xl font-bold tracking-tight">{profile.shortName}</span>
          <span aria-hidden="true" className="absolute inset-0 -z-10 rounded-2xl bg-accent-violet/30 blur-2xl" />
        </motion.div>
        <div className="h-px w-40 overflow-hidden bg-line">
          <motion.div
            className="h-full bg-linear-to-r from-accent-blue via-accent-violet to-accent-cyan"
            initial={{ x: "-100%" }}
            animate={{ x: "0%" }}
            transition={{ duration: 0.85, ease: "easeInOut" }}
          />
        </div>
        <span className="sr-only">Loading…</span>
      </div>
    </motion.div>
  );
}
