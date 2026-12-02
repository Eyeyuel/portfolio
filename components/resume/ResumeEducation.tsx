"use client";

import { motion } from "motion/react";
import { ResumeSection } from "./ResumeSection";
import { GraduationCap } from "lucide-react";
import { Education } from "@/types/resume";

interface ResumeEducationProps {
  education: Education;
}

export function ResumeEducation({ education }: ResumeEducationProps) {
  return (
    <ResumeSection title="Education">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5 }}
        className="bg-card text-card-foreground p-6 shadow-sm max-w-xl"
      >
        <div className="flex items-start gap-4">
          <div className="shrink-0 mt-1">
            <GraduationCap
              className="h-6 w-6 text-(--color-purple)"
              aria-hidden="true"
            />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">
              {education.degree}
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              {education.school}
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-foreground mt-2">
              <span>{education.period}</span>
              <span>GPA: {education.gpa}</span>
            </div>
          </div>
        </div>
      </motion.div>
    </ResumeSection>
  );
}
