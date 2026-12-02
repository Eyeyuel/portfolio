"use client";

import { ReactNode } from "react";
import { motion } from "motion/react";

const motionHeadings = {
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
};

const Title = ({
  children,
  symbol = "#",
  as = "h2",
}: {
  children: ReactNode;
  symbol?: string;
  as?: "h1" | "h2" | "h3";
}) => {
  const Heading = motionHeadings[as];

  return (
    <Heading
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        type: "spring",
        stiffness: 100,
        damping: 12,
      }}
      className="text-card-foreground text-xl font-semibold flex items-center pb-6"
    >
      <span className="text-purple-500">{symbol}</span>
      {children}
    </Heading>
  );
};

export default Title;
