"use client";

import { motion } from "motion/react";
import { Card, CardContent, CardDescription, CardTitle } from "./ui/card";

const SimpleCard = ({
  title,
  description,
  status,
  techStack,
  btnText,
  url,
}: {
  title: string;
  description: string;
  status?: string;
  techStack?: string[];
  btnText?: string;
  url?: string;
}) => {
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
      <Card className="rounded-none bg-transparent h-full p-0 gap-0 flex flex-col justify-between">
        <div>
          <CardTitle className="border-b p-2.5 flex items-center justify-between gap-2">
            <span>{title}</span>
            {status && (
              <span className="text-xs font-normal border border-purple/60 text-purple px-2 py-0.5 shrink-0">
                {status}
              </span>
            )}
          </CardTitle>
          {techStack && techStack.length > 0 && (
            <div className="border-b px-2.5 py-1.5 text-xs text-muted-foreground">
              {techStack.join(", ")}
            </div>
          )}
        </div>
        <CardContent className="p-2.5 pb-5 space-y-4 flex-1 flex flex-col justify-between">
          <CardDescription className="leading-relaxed">
            {description}
          </CardDescription>
          {btnText && url && (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="py-1 px-3 w-fit text-card-foreground text-sm border border-purple hover:bg-purple hover:text-primary-foreground transition-colors"
            >
              {btnText} &#x21ad;
            </a>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default SimpleCard;
