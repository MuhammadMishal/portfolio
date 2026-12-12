import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

interface SectionProps {
  id: string;
  /** id of the heading element that labels this region. */
  labelledBy?: string;
  className?: string;
  children: ReactNode;
}

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-6xl px-5 sm:px-8", className)}>{children}</div>;
}

export function Section({ id, labelledBy, className, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("relative scroll-mt-16 py-24 sm:py-32", className)}
    >
      <Container>{children}</Container>
    </section>
  );
}
