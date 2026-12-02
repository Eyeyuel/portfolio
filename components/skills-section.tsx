"use client";

import { motion } from "motion/react";
import { DotSquare } from "./dot-square";
import { IncompleteSquare } from "./incomplete-square";
import SimpleCard from "./simple-card";
import { resumeData } from "@/data/resume";

const SkillsSection = () => {
  return (
    <section aria-labelledby="home-skills-heading">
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
        <h2 id="home-skills-heading" className="flex items-center">
          <span className="text-purple">#</span>
          skills
        </h2>
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "25%" }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="h-0.5 bg-purple"
        />
      </motion.div>

      <div className="flex gap-8">
        <div className="hidden lg:block relative w-1/3 min-h-[280px]">
          <DotSquare gap={2} className="top-48 right-24 grid-cols-5" />
          <DotSquare gap={2} className="top-14 left-12 grid-cols-5" />
          <IncompleteSquare className="w-[70px] h-[70px] top-10 right-24" />
          <IncompleteSquare className="bottom-10 right-5 w-[40px] h-[40px]" />
        </div>
        <div className="flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {resumeData.skills.map((category) => (
              <SimpleCard
                key={category.name}
                title={category.name}
                description={category.skills.join(", ")}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
