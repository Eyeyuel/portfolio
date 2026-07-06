"use client";

import { motion } from "motion/react";
import { ResumeSection } from "./ResumeSection";
import { ProjectCard } from "./ProjectCard";
import { Project } from "@/types/resume";

interface ResumeProjectsProps {
  projects: Project[];
}

export function ResumeProjects({ projects }: ResumeProjectsProps) {
  return (
    <ResumeSection title="Projects">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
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
    </ResumeSection>
  );
}
