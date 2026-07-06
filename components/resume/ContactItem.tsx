import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface ContactItemProps {
  icon: LucideIcon;
  text: string;
  href?: string;
  className?: string;
}

export function ContactItem({
  icon: Icon,
  text,
  href,
  className,
}: ContactItemProps) {
  const content = (
    <div className={cn("flex items-center gap-2 text-foreground", className)}>
      <Icon className="h-4 w-4 shrink-0 text-(--color-purple)" />
      <span className="text-sm">{text}</span>
    </div>
  );

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="transition-colors hover:text-foreground"
      >
        {content}
      </a>
    );
  }

  return content;
}
