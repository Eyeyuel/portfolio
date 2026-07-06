import { Download, Eye } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface ResumeActionsProps {
  resumeUrl: string;
  viewUrl: string;
}

export function ResumeActions({ resumeUrl, viewUrl }: ResumeActionsProps) {
  return (
    <div className="flex gap-4 justify-center py-8">
      <Link
        href={resumeUrl}
        download
        className={cn(
          "inline-flex items-center gap-2 rounded-full border border-border px-6 py-2.5 text-sm font-medium",
          "text-foreground hover:bg-muted transition-colors",
        )}
      >
        <Download className="h-4 w-4" />
        Download Resume
      </Link>

      <Link
        href={viewUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "inline-flex items-center gap-2 rounded-full border border-border px-6 py-2.5 text-sm font-medium",
          "text-foreground hover:bg-muted transition-colors",
        )}
      >
        <Eye className="h-4 w-4" />
        View Resume
      </Link>
    </div>
  );
}
