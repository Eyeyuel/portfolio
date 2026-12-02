"use client";

import { motion } from "motion/react";
import { Award } from "lucide-react";
import { ResumeSection } from "./ResumeSection";
import { Certification } from "@/types/resume";

interface ResumeCertificationsProps {
  certifications: Certification[];
}

export function ResumeCertifications({
  certifications,
}: ResumeCertificationsProps) {
  if (certifications.length === 0) return null;

  return (
    <ResumeSection title="Certifications">
      <div className="grid gap-4 md:grid-cols-2">
        {certifications.map((cert, index) => (
          <motion.div
            key={cert.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-card text-card-foreground p-6 shadow-sm"
          >
            <div className="flex items-start gap-4">
              <div className="shrink-0 mt-1">
                <Award
                  className="h-6 w-6 text-(--color-purple)"
                  aria-hidden="true"
                />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">
                  {cert.name}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {cert.issuer}
                </p>
                <p className="text-sm text-foreground/85 mt-2">
                  {cert.details}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </ResumeSection>
  );
}
