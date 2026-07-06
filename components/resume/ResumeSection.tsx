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
    <section className={cn("py-16", className)}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
            {title}
          </h2>
          {description && (
            <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">
              {description}
            </p>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
