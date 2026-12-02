"use client";

import { motion } from "motion/react";
import { CardDescription, CardTitle } from "@/components/ui/card";
import { FaTelegramPlane } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import { Phone } from "lucide-react";
import { resumeData } from "@/data/resume";

export default function ContactsContent() {
  const { personal } = resumeData;

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 12,
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className="grid grid-cols-1 gap-8 md:grid-cols-2 mb-12"
    >
      <motion.div variants={itemVariants}>
        <CardDescription className="text-foreground/90 leading-relaxed text-sm sm:text-base">
          I&apos;m open to full-time opportunities, freelance engineering work,
          and technical collaborations. If you have a project, role, or
          question, don&apos;t hesitate to reach out.
        </CardDescription>
      </motion.div>

      <motion.div
        variants={itemVariants}
        className="flex justify-start md:justify-end"
      >
        <div className="w-fit p-6 border-2 space-y-4">
          <CardTitle>Message me here!</CardTitle>

          <div className="space-y-3 text-sm text-foreground">
            <a
              href={personal.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-purple transition-colors"
            >
              <FaTelegramPlane className="w-4 h-4" aria-hidden="true" />
              <span>{personal.telegramHandle}</span>
            </a>

            <a
              href={`mailto:${personal.email}`}
              className="flex items-center gap-2 hover:text-purple transition-colors"
            >
              <SiGmail className="w-4 h-4" aria-hidden="true" />
              <span>{personal.email}</span>
            </a>

            <a
              href={`tel:${personal.phone.replace(/\s+/g, "")}`}
              className="flex items-center gap-2 hover:text-purple transition-colors"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>{personal.phone}</span>
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
