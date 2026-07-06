"use client";

import { motion } from "motion/react";
import { ResumeSection } from "./ResumeSection";
import { SkillBadge } from "./SkillBadge";

interface ResumeInterestsProps {
  interests: string[];
}

export function ResumeInterests({ interests }: ResumeInterestsProps) {
  return (
    <ResumeSection title="Interests">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5 }}
        className="flex flex-wrap gap-2"
      >
        {interests.map((interest) => (
          <SkillBadge key={interest} skill={interest} />
        ))}
      </motion.div>
    </ResumeSection>
  );
}
