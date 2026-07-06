import { cn } from "@/lib/utils";

interface SkillBadgeProps {
  skill: string;
  className?: string;
}

export function SkillBadge({ skill, className }: SkillBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-(--color-purple)/50 bg-background text-foreground px-3 py-1 text-sm font-medium",
        className,
      )}
    >
      {skill}
    </span>
  );
}
