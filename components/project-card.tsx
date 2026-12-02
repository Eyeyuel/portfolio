"use client";

import Image, { StaticImageData } from "next/image";
import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardTitle } from "./ui/card";

const ProjectCard = ({
  src,
  description,
  techStack,
  title,
  role,
  status,
  description2,
  btnText,
  url,
  liveUrl,
}: {
  src?: string | StaticImageData;
  description?: string;
  techStack?: string[];
  title: string;
  role?: string;
  status?: string;
  description2?: string;
  btnText?: string;
  url?: string;
  liveUrl?: string;
}) => {
  const techText = techStack?.join(", ") || description;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        type: "spring",
        stiffness: 100,
        damping: 12,
      }}
      whileHover={{ y: -5 }}
      className="h-full"
    >
      <Card className="flex h-full flex-col justify-between gap-4 rounded-none bg-transparent py-0 pb-6">
        <div>
          {src ? (
            <CardContent className="border-b py-4 flex items-center justify-between gap-2">
              <Image
                width={150}
                height={100}
                alt={`${title} preview`}
                src={src}
                className="h-24 w-auto object-contain"
              />
              {status && (
                <span className="text-xs border border-purple/60 text-purple px-2 py-0.5 self-start">
                  {status}
                </span>
              )}
            </CardContent>
          ) : (
            <CardContent className="border-b py-5 bg-muted/20 flex items-center justify-between gap-2 min-h-[112px]">
              <div className="space-y-1">
                {role && (
                  <p className="text-xs uppercase tracking-wider text-purple">
                    {role}
                  </p>
                )}
                <p className="text-sm font-medium text-muted-foreground">
                  {techStack?.slice(0, 3).join(" · ")}
                </p>
              </div>
              {status && (
                <span className="text-xs border border-purple/60 text-purple px-2 py-0.5 shrink-0 self-start">
                  {status}
                </span>
              )}
            </CardContent>
          )}

          {techText && (
            <CardDescription className="border-b px-4 py-2 text-xs sm:text-sm">
              {techText}
            </CardDescription>
          )}

          <CardContent className="flex flex-col gap-2 pt-4">
            <CardTitle className="text-lg sm:text-xl leading-snug">
              {title}
            </CardTitle>
            {description2 && (
              <CardDescription className="text-sm sm:text-base leading-relaxed">
                {description2}
              </CardDescription>
            )}
          </CardContent>
        </div>

        {(url || liveUrl) && (
          <CardContent className="flex flex-wrap gap-3 pt-2">
            {btnText && url && (
              <Button
                asChild
                className="w-fit cursor-pointer rounded-none border border-purple bg-transparent text-foreground hover:bg-purple hover:text-primary-foreground"
              >
                <a href={url} target="_blank" rel="noopener noreferrer">
                  {btnText} &#x21ad;
                </a>
              </Button>
            )}
            {liveUrl && (
              <Button
                asChild
                className="w-fit cursor-pointer rounded-none border border-border bg-transparent text-foreground hover:bg-accent"
              >
                <a href={liveUrl} target="_blank" rel="noopener noreferrer">
                  live &#x21ad;
                </a>
              </Button>
            )}
          </CardContent>
        )}
      </Card>
    </motion.div>
  );
};

export default ProjectCard;
