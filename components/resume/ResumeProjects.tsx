"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ResumeSection } from "./ResumeSection";
import { ProjectCard } from "./ProjectCard";
import { Project } from "@/types/resume";

interface ResumeProjectsProps {
  projects: Project[];
}

export function ResumeProjects({ projects }: ResumeProjectsProps) {
  const featuredProjects = projects.filter((p) => p.tier === "featured");

  return (
    <ResumeSection title="Projects">
      <div className="grid gap-6 md:grid-cols-2">
        {featuredProjects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <ProjectCard {...project} />
          </motion.div>
        ))}
      </div>
      <div className="mt-6">
        <Link
          href="/projects"
          className="inline-block text-sm text-foreground/80 hover:text-purple transition-colors"
        >
          View all projects (including earlier &amp; in-progress builds) →
        </Link>
      </div>
    </ResumeSection>
  );
}
