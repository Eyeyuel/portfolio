"use client";

import { motion } from "motion/react";
import { Card, CardDescription } from "./ui/card";
import { DotSquare } from "./dot-square";
import Image from "next/image";
import Link from "next/link";
import { resumeData } from "@/data/resume";

const AboutSection = () => {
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
    <section aria-labelledby="home-about-heading">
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
        <h2 id="home-about-heading" className="flex items-center">
          <span className="text-purple">#</span>
          about-me
        </h2>
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "40%" }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="h-0.5 bg-purple"
        />
      </motion.div>

      <div className="w-full">
        <Card className="flex md:flex-row justify-between gap-8 bg-transparent border-none shadow-none">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="px-5 md:p-0 basis-[55%] flex flex-col items-start gap-4 **:text-foreground!"
          >
            {resumeData.about.paragraphs.map((paragraph, index) => (
              <motion.div key={index} variants={itemVariants}>
                <CardDescription className="leading-relaxed">
                  {paragraph}
                </CardDescription>
              </motion.div>
            ))}

            <motion.div variants={itemVariants} className="pt-2">
              <Link
                href="/about"
                className="inline-block border border-purple px-4 py-1.5 text-sm text-foreground hover:bg-purple hover:text-primary-foreground transition-colors"
              >
                Read more &#x21ad;
              </Link>
            </motion.div>
          </motion.div>

          <div className="hidden md:block basis-[45%] relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                type: "spring",
                stiffness: 150,
                damping: 15,
                delay: 0.2,
              }}
            >
              <Image
                width={300}
                height={200}
                alt=""
                src="/vercel.svg"
              />
            </motion.div>

            <DotSquare
              gap={3}
              row={4}
              className="absolute top-[30%] right-[20%] grid-cols-5"
            />
            <DotSquare gap={2} className="absolute top-0 left-0 grid-cols-5" />
          </div>
        </Card>
      </div>
    </section>
  );
};

export default AboutSection;
