"use client";

import { motion } from "motion/react";
import { ResumeSection } from "./ResumeSection";

interface ResumeSummaryProps {
  summary: string | string[];
}

export function ResumeSummary({ summary }: ResumeSummaryProps) {
  const paragraphs = Array.isArray(summary) ? summary : [summary];

  return (
    <ResumeSection title="Summary">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        className="space-y-4 max-w-3xl"
      >
        {paragraphs.map((paragraph, index) => (
          <p
            key={index}
            className="text-base sm:text-lg text-foreground/85 leading-relaxed"
          >
            {paragraph}
          </p>
        ))}
      </motion.div>
    </ResumeSection>
  );
}
