"use client";

import { motion } from "motion/react";
import { ResumeSection } from "./ResumeSection";
import { SkillBadge } from "./SkillBadge";
import { SkillCategory } from "@/types/resume";

interface ResumeSkillsProps {
  skills: SkillCategory[];
}

export function ResumeSkills({ skills }: ResumeSkillsProps) {
  return (
    <ResumeSection title="Technical Skills">
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((category, index) => (
          <motion.div
            key={category.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
              {category.name}
            </h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <SkillBadge key={skill} skill={skill} />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </ResumeSection>
  );
}
