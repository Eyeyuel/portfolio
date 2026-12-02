"use client";

import { motion } from "motion/react";
import { ResumeSection } from "./ResumeSection";
import { ExperienceCard } from "./ExperienceCard";
import { Experience } from "@/types/resume";

interface ResumeExperienceProps {
  experience: Experience[];
}

export function ResumeExperience({ experience }: ResumeExperienceProps) {
  const primaryExperience = experience.filter(
    (exp) => exp.category === "primary",
  );
  const additionalExperience = experience.filter(
    (exp) => exp.category === "additional",
  );

  return (
    <>
      <ResumeSection title="Professional Experience">
        <div className="space-y-6">
          {primaryExperience.map((exp, index) => (
            <motion.div
              key={`${exp.company}-${exp.title}`}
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

      {additionalExperience.length > 0 && (
        <ResumeSection title="Additional Experience">
          <div className="space-y-6">
            {additionalExperience.map((exp, index) => (
              <motion.div
                key={`${exp.company}-${exp.title}`}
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
      )}
    </>
  );
}
