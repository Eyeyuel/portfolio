"use client";

import { useRef } from "react";
import {
  motion,
  useAnimate,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { Card, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Square } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { DotSquare } from "@/components/dot-square";
import { resumeData } from "@/data/resume";

export default function Hero() {
  const [scope, animate] = useAnimate();
  const { scrollY } = useScroll();
  const hasScrolledAway = useRef(false);
  const isJiggling = useRef(false);
  const { personal } = resumeData;

  const triggerJiggle = async () => {
    if (isJiggling.current) return;
    isJiggling.current = true;
    try {
      await animate(
        scope.current,
        { y: -6 },
        { type: "spring", stiffness: 600, damping: 50, duration: 0.1 },
      );
      await animate(
        scope.current,
        { y: 0 },
        { type: "spring", stiffness: 600, damping: 50, duration: 0.1 },
      );
    } finally {
      setTimeout(() => {
        isJiggling.current = false;
      }, 300);
    }
  };

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 50) {
      hasScrolledAway.current = true;
    }
    if (latest === 0 && hasScrolledAway.current && !isJiggling.current) {
      hasScrolledAway.current = false;
      triggerJiggle();
    }
  });

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const textVariants = {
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
    <motion.section ref={scope} className="w-full" aria-label="Introduction">
      <Card className="flex flex-col lg:flex-row justify-between bg-transparent border-none shadow-none gap-8">
        {/* Left side – Text */}
        <div className="basis-[55%] flex flex-col items-start justify-center">
          <CardContent>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.h1
                variants={textVariants}
                className="text-2xl sm:text-3xl font-semibold leading-snug lg:leading-11"
              >
                I&apos;m a{" "}
                <span className="text-purple">Full-Stack Developer</span>{" "}
                specializing in{" "}
                <span className="text-purple">{personal.heroHighlight}</span>
              </motion.h1>
            </motion.div>
          </CardContent>

          <CardContent>
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5, ease: "easeOut" }}
            >
              <CardDescription className="text-sm text-foreground md:text-base lg:mt-6 leading-relaxed">
                {personal.heroBio}
              </CardDescription>
            </motion.div>
          </CardContent>

          <CardContent>
            <motion.div
              className="flex flex-wrap gap-3 mt-4"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                delay: 0.8,
                type: "spring" as const,
                stiffness: 200,
              }}
            >
              <Button
                asChild
                className="rounded-none border border-purple bg-transparent text-foreground hover:bg-purple hover:text-primary-foreground cursor-pointer"
              >
                <Link href="/contacts">Contact me!!</Link>
              </Button>
              <Button
                asChild
                className="rounded-none border border-border bg-transparent text-foreground hover:bg-accent cursor-pointer"
              >
                <Link href="/resume">View resume</Link>
              </Button>
            </motion.div>
          </CardContent>
        </div>

        {/* Right side – Image + decorations */}
        <div className="basis-[45%] relative flex justify-center items-center pb-8 lg:pb-0">
          <motion.div
            className="absolute bottom-0 z-10 max-w-full px-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6, ease: "easeOut" }}
          >
            <Card className="flex flex-row items-center gap-2 w-auto px-3 py-1.5 rounded-none shadow-lg">
              <Square
                className="w-4 h-4 shrink-0"
                fill="purple"
                stroke="purple"
                aria-hidden="true"
              />
              <CardDescription className="text-xs sm:text-sm text-foreground">
                {personal.currentlyWorkingOn}
              </CardDescription>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              delay: 0.4,
              type: "spring" as const,
              stiffness: 150,
              damping: 15,
            }}
          >
            <Image
              width={300}
              height={300}
              alt={`${personal.name} portrait`}
              src={personal.photo}
              loading="eager"
              fetchPriority="high"
              className="max-w-[250px] w-full h-auto object-contain"
              priority
            />
          </motion.div>

          <DotSquare
            className="absolute top-[50%] right-0 grid-cols-5"
            col={5}
            row={5}
            gap={4}
          />
        </div>
      </Card>
    </motion.section>
  );
}
