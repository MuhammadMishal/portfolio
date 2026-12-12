import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
import { cn } from "@/utils/cn";

export type ButtonVariant = "brand" | "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "group/btn relative inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-all duration-300 ease-out focus-visible:outline-offset-4 disabled:pointer-events-none disabled:opacity-45 active:scale-[0.98]";

const variants: Record<ButtonVariant, string> = {
  brand:
    "bg-linear-to-r from-accent-blue to-accent-violet text-white shadow-(--shadow-glow) hover:-translate-y-0.5 hover:brightness-110",
  primary: "bg-fg text-bg hover:-translate-y-0.5 hover:opacity-90",
  secondary:
    "glass text-fg hover:-translate-y-0.5 hover:border-line-strong hover:bg-fg/5",
  ghost: "text-muted hover:text-fg hover:bg-fg/5",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-sm",
  lg: "h-12 px-7 text-base",
};

export function buttonStyles(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className?: string,
): string {
  return cn(base, variants[variant], sizes[size], className);
}

interface CommonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: ReactNode;
  iconRight?: ReactNode;
}

type ButtonProps = CommonProps & ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({
  variant,
  size,
  icon,
  iconRight,
  className,
  children,
  type = "button",
  ...rest
}: ButtonProps) {
  return (
    <button type={type} className={buttonStyles(variant, size, className)} {...rest}>
      {icon}
      {children}
      {iconRight}
    </button>
  );
}

type ButtonLinkProps = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; external?: boolean };

export function ButtonLink({
  variant,
  size,
  icon,
  iconRight,
  className,
  children,
  external,
  ...rest
}: ButtonLinkProps) {
  const externalProps = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <a className={buttonStyles(variant, size, className)} {...externalProps} {...rest}>
      {icon}
      {children}
      {iconRight}
    </a>
  );
}
