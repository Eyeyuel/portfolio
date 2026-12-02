import { Download, Eye } from "lucide-react";
import { cn } from "@/lib/utils";

interface ResumeActionsProps {
  resumeUrl: string;
  viewUrl: string;
}

export function ResumeActions({ resumeUrl, viewUrl }: ResumeActionsProps) {
  return (
    <div className="flex flex-wrap gap-4 justify-center py-8">
      <a
        href={resumeUrl}
        download="Eyuel_Teklu_Resume.pdf"
        className={cn(
          "inline-flex items-center gap-2 rounded-full border border-border px-6 py-2.5 text-sm font-medium",
          "text-foreground hover:bg-muted transition-colors",
        )}
      >
        <Download className="h-4 w-4" aria-hidden="true" />
        Download Resume
      </a>

      <a
        href={viewUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "inline-flex items-center gap-2 rounded-full border border-border px-6 py-2.5 text-sm font-medium",
          "text-foreground hover:bg-muted transition-colors",
        )}
      >
        <Eye className="h-4 w-4" aria-hidden="true" />
        View Resume
      </a>
    </div>
  );
}
