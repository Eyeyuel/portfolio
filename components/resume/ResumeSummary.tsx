"use client";

import { motion } from "motion/react";
import { ResumeSection } from "./ResumeSection";

interface ResumeSummaryProps {
  summary: string;
}

export function ResumeSummary({ summary }: ResumeSummaryProps) {
  return (
    <ResumeSection title="Summary">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
      >
        <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl">
          {summary}
        </p>
      </motion.div>
    </ResumeSection>
  );
}
