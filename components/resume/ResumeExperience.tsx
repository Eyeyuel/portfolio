"use client";

import { motion } from "motion/react";
import { ResumeSection } from "./ResumeSection";
import { ExperienceCard } from "./ExperienceCard";
import { Experience } from "@/types/resume";

interface ResumeExperienceProps {
  experience: Experience[];
}

export function ResumeExperience({ experience }: ResumeExperienceProps) {
  return (
    <ResumeSection title="Experience">
      <div className="space-y-6">
        {experience.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <ExperienceCard {...exp} />
          </motion.div>
        ))}
      </div>
    </ResumeSection>
  );
}
