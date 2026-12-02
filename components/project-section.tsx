"use client";

import { motion } from "motion/react";
import Link from "next/link";
import ProjectCard from "./project-card";
import { resumeData } from "@/data/resume";

export default function ProjectsSection() {
  const featuredProjects = resumeData.projects.filter(
    (project) => project.tier === "featured",
  );

  return (
    <section aria-labelledby="home-projects-heading">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{
          type: "spring",
          stiffness: 100,
          damping: 12,
        }}
        className="text-xl text-card-foreground flex items-center gap-2 pb-6"
      >
        <h2 id="home-projects-heading" className="flex items-center">
          <span className="text-purple">#</span>
          projects
        </h2>
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "45%" }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="h-0.5 bg-purple"
        />
        <Link
          className="text-sm sm:text-base ml-auto hover:text-purple transition-colors"
          href="/projects"
        >
          View all ⟿
        </Link>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {featuredProjects.map((project) => (
          <ProjectCard
            key={project.title}
            src={project.image}
            role={project.role}
            status={project.status}
            techStack={project.techStack}
            title={project.title}
            description2={project.description}
            btnText={project.githubUrl ? "github" : undefined}
            url={project.githubUrl}
            liveUrl={project.liveUrl}
          />
        ))}
      </div>
    </section>
  );
}
