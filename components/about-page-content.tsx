"use client";

import { motion } from "motion/react";
import { Card, CardDescription } from "@/components/ui/card";
import Image from "next/image";
import Title from "@/components/title";
import { DotSquare } from "@/components/dot-square";
import { resumeData } from "@/data/resume";

export default function AboutPageContent() {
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
    <div>
      <Title as="h1" symbol="/">
        about-me
      </Title>

      <motion.p
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{
          type: "spring",
          stiffness: 100,
          damping: 12,
          delay: 0.1,
        }}
        className="text-card-foreground"
      >
        Who am I?
      </motion.p>

      <div className="mt-12">
        <div className="w-full">
          <Card className="flex flex-col md:flex-row justify-between gap-8 bg-transparent border-none shadow-none">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="basis-[58%] flex flex-col items-start gap-4"
            >
              {resumeData.about.paragraphs.map((paragraph, index) => (
                <motion.div key={index} variants={itemVariants}>
                  <CardDescription className="text-foreground/90 leading-relaxed text-sm sm:text-base">
                    {paragraph}
                  </CardDescription>
                </motion.div>
              ))}
            </motion.div>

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
              className="hidden md:block basis-[42%] relative"
            >
              <Image
                width={300}
                height={200}
                alt=""
                className="w-auto h-auto"
                src="/vercel.svg"
              />

              <DotSquare
                gap={3}
                row={4}
                className="absolute top-[30%] right-[20%] grid-cols-5"
              />
              <DotSquare
                gap={2}
                className="absolute top-0 left-0 grid-cols-5"
              />
            </motion.div>
          </Card>
        </div>
      </div>
    </div>
  );
}
