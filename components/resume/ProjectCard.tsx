"use client";

import { motion } from "motion/react";
import { ExternalLink, Github } from "lucide-react";
import { cn } from "@/lib/utils";
import { SkillBadge } from "./SkillBadge";

interface ProjectCardProps {
  title: string;
  role?: string;
  status?: string;
  techStack: string[];
  description: string;
  highlights?: string[];
  githubUrl?: string;
  liveUrl?: string;
  className?: string;
}

export function ProjectCard({
  title,
  role,
  status,
  techStack,
  description,
  highlights,
  githubUrl,
  liveUrl,
  className,
}: ProjectCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      className={cn(
        "bg-card text-card-foreground p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between h-full",
        className,
      )}
    >
      <div>
        <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
          <div>
            <h3 className="text-lg font-semibold text-foreground">{title}</h3>
            {role && <p className="text-sm text-muted-foreground">{role}</p>}
          </div>
          {status && (
            <span className="text-xs border border-purple/50 text-purple px-2.5 py-0.5 rounded-full">
              {status}
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {techStack.map((tech) => (
            <SkillBadge key={tech} skill={tech} />
          ))}
        </div>

        <p className="text-sm text-foreground/80 mb-4 leading-relaxed">
          {description}
        </p>

        {highlights && highlights.length > 0 && (
          <ul className="space-y-2 mb-4">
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
      </div>

      {(githubUrl || liveUrl) && (
        <div className="flex flex-wrap gap-4 pt-3 border-t border-border/50">
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-foreground hover:text-purple transition-colors"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              GitHub
            </a>
          )}
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-foreground hover:text-purple transition-colors"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              Live Demo
            </a>
          )}
        </div>
      )}
    </motion.div>
  );
}
