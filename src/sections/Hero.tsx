import { motion, type Variants } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/Button";
import { Container } from "@/components/Section";
import { ProfileFrame } from "@/components/ProfileFrame";
import { ResumeButton } from "@/components/ResumeButton";
import { SocialLinks } from "@/components/SocialLinks";
import { profile } from "@/data/profile";
import { useTypewriter } from "@/hooks/useTypewriter";

const ease = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

const wordReveal: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.8, ease } },
};

function RevealWord({ children, className }: { children: string; className?: string }) {
  return (
    <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
      <motion.span variants={wordReveal} className={`inline-block ${className ?? ""}`}>
        {children}
      </motion.span>
    </span>
  );
}

export function Hero() {
  const typed = useTypewriter(profile.interests);

  return (
    <section id="home" aria-labelledby="hero-title" className="relative flex min-h-svh items-center overflow-hidden pb-20 pt-32 lg:pt-28">
      {/* background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid mask-fade absolute inset-0" />
        <div className="absolute -left-40 top-10 size-[520px] rounded-full bg-accent-blue/15 blur-[120px]" />
        <div className="absolute -right-32 top-1/3 size-[460px] rounded-full bg-accent-violet/15 blur-[120px]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-bg to-transparent" />
      </div>

      <Container className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div variants={fadeUp}>
            <span className="glass inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-muted">
              <span className="relative flex size-2">
                <span className="animate-ping-soft absolute inline-flex size-full rounded-full bg-success/70" />
                <span className="relative inline-flex size-2 rounded-full bg-success" />
              </span>
              {profile.availability}
            </span>
          </motion.div>

          <h1
            id="hero-title"
            className="mt-7 font-display text-[2.6rem] font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl"
          >
            <motion.span variants={container} className="block">
              <RevealWord>Hi,</RevealWord> <RevealWord>I&apos;m</RevealWord>
            </motion.span>
            <motion.span variants={container} className="block">
              <RevealWord className="text-gradient">Muhammad</RevealWord>{" "}
              <RevealWord className="text-gradient">Mishal.</RevealWord>
            </motion.span>
          </h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 font-display text-xl font-medium tracking-tight text-fg sm:text-2xl"
          >
            {profile.tagline}
          </motion.p>

          <motion.p variants={fadeUp} className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {profile.description}
          </motion.p>

          <motion.div variants={fadeUp} className="mt-6 flex min-h-8 items-center gap-2 font-mono text-sm text-muted">
            <span className="sr-only">Interests: {profile.interests.join(", ")}.</span>
            <span aria-hidden="true" className="flex items-center gap-2">
              <span className="text-accent-cyan">&gt;</span>
              <span>Interested in</span>
              <span className="text-fg">
                {typed}
                <span className="animate-blink ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[3px] bg-accent-blue" />
              </span>
            </span>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ButtonLink
              href="#projects"
              variant="brand"
              size="lg"
              iconRight={<ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" aria-hidden="true" />}
            >
              View My Projects
            </ButtonLink>
            <ResumeButton variant="secondary" size="lg" />
          </motion.div>

          <motion.div variants={fadeUp} className="mt-9 flex items-center gap-5">
            <SocialLinks />
            <span aria-hidden="true" className="h-px w-10 bg-line-strong" />
            <span className="text-xs text-subtle">Find me online</span>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease }}
        >
          <ProfileFrame />
        </motion.div>
      </Container>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-subtle transition-colors hover:text-fg lg:flex"
      >
        <span className="font-mono uppercase tracking-[0.2em]">Scroll</span>
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}>
          <ArrowDown className="size-4" aria-hidden="true" />
        </motion.span>
      </a>
    </section>
  );
}
