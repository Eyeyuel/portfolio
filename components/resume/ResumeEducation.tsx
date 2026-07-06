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
        className="bg-card text-card-foreground p-6 shadow-sm max-w-lg"
      >
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 mt-1">
            <GraduationCap className="h-6 w-6 text-(--color-purple)" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">
              {education.degree}
            </h3>
            <p className="text-sm text-muted-foreground/70 mt-1">
              {education.school}
            </p>
            <p className="text-sm text-foreground mt-2">GPA: {education.gpa}</p>
          </div>
        </div>
      </motion.div>
    </ResumeSection>
  );
}
