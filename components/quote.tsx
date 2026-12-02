"use client";

import { motion } from "motion/react";
import { QuoteIcon } from "lucide-react";

const Quote = ({ text, by }: { text?: string; by?: string }) => {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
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

  const wobble = {
    rotate: [0, -12, 10, -6, 4, 0],
    transition: {
      duration: 0.5,
      ease: "easeInOut" as const,
    },
  };

  return (
    <motion.figure
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className="w-fit flex flex-col"
    >
      <motion.blockquote variants={itemVariants}>
        <div className="relative border p-6 font-semibold text-lg text-card-foreground">
          <motion.span
            aria-hidden="true"
            className="bg-background absolute -top-2.5 left-3 scale-x-[-1] inline-block"
            initial={{ rotate: 0 }}
            whileInView={wobble}
            viewport={{ once: true }}
          >
            <QuoteIcon fill="none" stroke="currentColor" />
          </motion.span>

          <motion.span
            aria-hidden="true"
            className="bg-background absolute -bottom-2.5 right-3 inline-block"
            initial={{ rotate: 0 }}
            whileInView={wobble}
            viewport={{ once: true }}
          >
            <QuoteIcon fill="none" stroke="currentColor" />
          </motion.span>

          {text}
        </div>
      </motion.blockquote>

      {by && (
        <motion.figcaption
          className="self-end border border-t-0 px-6 py-4 text-card-foreground"
          variants={itemVariants}
        >
          {by}
        </motion.figcaption>
      )}
    </motion.figure>
  );
};

export default Quote;
