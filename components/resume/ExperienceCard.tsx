"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface ExperienceCardProps {
  title: string;
  company: string;
  period: string;
  highlights: string[];
  className?: string;
}

export function ExperienceCard({
  title,
  company,
  period,
  highlights,
  className,
}: ExperienceCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className={cn(
        " bg-card text-card-foreground p-6 shadow-sm hover:shadow-md transition-shadow",
        className,
      )}
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground">{title}</h3>
          <p className="text-sm text-muted-foreground/70">{company}</p>
        </div>

        <span className="text-sm text-muted-foreground mt-1 sm:mt-0">
          {period}
        </span>
      </div>

      <ul className="space-y-2">
        {highlights.map((item, index) => (
          <li
            key={index}
            className="flex items-start gap-2 text-muted-foreground"
          >
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-(--color-purple)" />
            <span className="text-sm text-foreground/90">{item}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
