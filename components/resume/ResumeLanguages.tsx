"use client";

import { motion } from "motion/react";
import { ResumeSection } from "./ResumeSection";
import { Languages } from "lucide-react";
import { Language } from "@/types/resume";

interface ResumeLanguagesProps {
  languages: Language[];
}

export function ResumeLanguages({ languages }: ResumeLanguagesProps) {
  return (
    <ResumeSection title="Languages">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5 }}
        className="flex flex-wrap gap-3"
      >
        {languages.map((lang) => (
          <div
            key={lang.name}
            className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground"
          >
            <Languages className="h-4 w-4 text-(--color-purple)" />
            {lang.name}
            <span className="text-muted-foreground">·</span>
            <span className="text-foreground">{lang.proficiency}</span>
          </div>
        ))}
      </motion.div>
    </ResumeSection>
  );
}
