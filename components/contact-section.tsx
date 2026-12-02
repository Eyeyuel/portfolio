"use client";

import { motion } from "motion/react";
import { Card, CardContent, CardDescription, CardTitle } from "./ui/card";
import { FaLinkedin, FaTelegramPlane } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import { resumeData } from "@/data/resume";

const ContactsSection = () => {
  const { personal } = resumeData;

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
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
    <section aria-labelledby="home-contacts-heading" className="py-4">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{
          type: "spring",
          stiffness: 100,
          damping: 12,
        }}
        className="text-xl text-card-foreground flex items-center gap-2 pb-6 pt-6"
      >
        <h2 id="home-contacts-heading" className="flex items-center">
          <span className="text-purple">#</span>
          contacts
        </h2>
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "20%" }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="h-0.5 bg-purple"
        />
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        <Card className="md:flex-row items-start md:items-center justify-between gap-6 bg-transparent border-none shadow-none **:text-foreground">
          <motion.div variants={itemVariants} className="flex-1">
            <CardContent className="px-0 md:px-6">
              <CardDescription className="leading-relaxed">
                I&apos;m open to full-stack roles, freelance engineering
                projects, and technical collaborations. If you have a project or
                question, feel free to reach out.
              </CardDescription>
            </CardContent>
          </motion.div>

          <motion.div variants={itemVariants} className="flex-1 w-full">
            <div className="w-fit p-6 border-2 md:ml-auto space-y-4">
              <CardTitle>Message me here!</CardTitle>
              <div className="space-y-3 text-sm">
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
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-purple transition-colors"
                >
                  <FaLinkedin className="w-4 h-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </motion.div>
        </Card>
      </motion.div>
    </section>
  );
};

export default ContactsSection;
