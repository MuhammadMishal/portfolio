import { useRef, type HTMLAttributes, type MouseEvent } from "react";
import { cn } from "@/utils/cn";

/** Surface with a soft cursor-following glow and a gradient hairline on hover. */
export function SpotlightCard({
  className,
  children,
  onMouseMove,
  ...rest
}: HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      el.style.setProperty("--my", `${e.clientY - rect.top}px`);
    }
    onMouseMove?.(e);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      className={cn(
        "spotlight hairline rounded-2xl border border-line bg-surface/70 transition-colors duration-300 hover:border-line-strong",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
