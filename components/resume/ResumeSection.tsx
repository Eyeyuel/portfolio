import { cn } from "@/lib/utils";

interface ResumeSectionProps {
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}

export function ResumeSection({
  title,
  description,
  children,
  className,
}: ResumeSectionProps) {
  return (
    <section className={cn("py-12", className)}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            {title}
          </h2>
          {description && (
            <p className="mt-2 text-base sm:text-lg text-muted-foreground">
              {description}
            </p>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
