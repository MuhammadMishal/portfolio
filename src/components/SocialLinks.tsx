import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { githubUrl, linkedinUrl, mailtoUrl } from "@/utils/links";
import { cn } from "@/utils/cn";

interface SocialLinksProps {
  className?: string;
  includeEmail?: boolean;
  size?: "md" | "lg";
}

export function SocialLinks({ className, includeEmail = false, size = "md" }: SocialLinksProps) {
  const box = size === "lg" ? "size-12" : "size-10";
  const linkClass = cn(
    "grid place-items-center rounded-full border border-line bg-surface/60 text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:text-fg hover:shadow-(--shadow-glow)",
    box,
  );

  return (
    <ul className={cn("flex items-center gap-3", className)}>
      <li>
        <a href={githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className={linkClass}>
          <GithubIcon className="size-[18px]" />
        </a>
      </li>
      <li>
        <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className={linkClass}>
          <LinkedinIcon className="size-[18px]" />
        </a>
      </li>
      {includeEmail && mailtoUrl && (
        <li>
          <a href={mailtoUrl} aria-label="Send an email" className={linkClass}>
            <Mail className="size-[18px]" aria-hidden="true" />
          </a>
        </li>
      )}
    </ul>
  );
}
