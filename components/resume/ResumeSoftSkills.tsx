"use client";

import { motion } from "motion/react";
import { ResumeSection } from "./ResumeSection";
import { SkillBadge } from "./SkillBadge";

interface ResumeSoftSkillsProps {
  softSkills: string[];
}

export function ResumeSoftSkills({ softSkills }: ResumeSoftSkillsProps) {
  return (
    <ResumeSection title="Soft Skills">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5 }}
        className="flex flex-wrap gap-2"
      >
        {softSkills.map((skill) => (
          <SkillBadge key={skill} skill={skill} />
        ))}
      </motion.div>
    </ResumeSection>
  );
}
