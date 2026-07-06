"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { SkillBadge } from "./SkillBadge";

interface ProjectCardProps {
  title: string;
  role?: string;
  techStack: string[];
  description: string;
  highlights?: string[];
  className?: string;
}

export function ProjectCard({
  title,
  role,
  techStack,
  description,
  highlights,
  className,
}: ProjectCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className={cn(
        "bg-card text-card-foreground p-6 shadow-sm hover:shadow-md transition-shadow",
        className,
      )}
    >
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-foreground">{title}</h3>
        {role && <p className="text-sm text-muted-foreground/70">{role}</p>}
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {techStack.map((tech) => (
          <SkillBadge key={tech} skill={tech} />
        ))}
      </div>

      <p className="text-sm text-foreground/70 mb-4">{description}</p>

      {highlights && highlights.length > 0 && (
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
      )}
    </motion.div>
  );
}
