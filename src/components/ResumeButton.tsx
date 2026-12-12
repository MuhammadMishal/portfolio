import { Download } from "lucide-react";
import { Button, ButtonLink, type ButtonSize, type ButtonVariant } from "@/components/Button";
import { useToast } from "@/components/Toast";
import { profile } from "@/data/profile";

interface ResumeButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  label?: string;
  onClick?: () => void;
}

/**
 * Downloads the resume when `profile.resumeUrl` is set.
 * Until then it tells the visitor the file isn't uploaded yet instead of linking to a 404.
 */
export function ResumeButton({
  variant = "secondary",
  size = "md",
  className,
  label = "Download Resume",
  onClick,
}: ResumeButtonProps) {
  const { notify } = useToast();
  const icon = <Download className="size-4" aria-hidden="true" />;

  if (profile.resumeUrl) {
    return (
      <ButtonLink
        href={profile.resumeUrl}
        download={`${profile.name.replace(/\s+/g, "_")}_Resume.pdf`}
        variant={variant}
        size={size}
        className={className}
        icon={icon}
        onClick={onClick}
      >
        {label}
      </ButtonLink>
    );
  }

  return (
    <Button
      variant={variant}
      size={size}
      className={className}
      icon={icon}
      onClick={() => {
        notify("My resume isn't uploaded yet. Add a PDF to /public and set resumeUrl in src/data/profile.ts.");
        onClick?.();
      }}
    >
      {label}
    </Button>
  );
}
