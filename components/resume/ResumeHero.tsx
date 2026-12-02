"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ContactItem } from "./ContactItem";
import { Mail, Phone, MapPin, Github, Linkedin, Globe, Send } from "lucide-react";
import { PersonalInfo } from "@/types/resume";

interface ResumeHeroProps {
  personal: PersonalInfo;
}

export function ResumeHero({ personal }: ResumeHeroProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-card text-card-foreground p-6 sm:p-8 shadow-sm"
    >
      <div className="max-w-6xl mx-auto px-2 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="relative h-32 w-32 md:h-40 md:w-40 shrink-0 rounded-full overflow-hidden border-2 border-(--color-purple) shadow-lg">
            <Image
              src={personal.photo}
              alt={personal.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 128px, 160px"
              priority
            />
          </div>
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">
              {personal.name}
            </h1>
            <p className="text-lg sm:text-xl text-purple mt-2 font-medium">
              {personal.title}
            </p>

            <p className="mt-4 text-foreground/90 max-w-2xl leading-relaxed">
              {personal.heroBio}
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm">
              <ContactItem
                icon={Mail}
                text={personal.email}
                href={`mailto:${personal.email}`}
              />
              <ContactItem
                icon={Phone}
                text={personal.phone}
                href={`tel:${personal.phone.replace(/\s+/g, "")}`}
              />
              <ContactItem icon={MapPin} text={personal.location} />
              <ContactItem icon={Github} text="GitHub" href={personal.github} />
              <ContactItem
                icon={Linkedin}
                text="LinkedIn"
                href={personal.linkedin}
              />
              <ContactItem
                icon={Send}
                text={personal.telegramHandle}
                href={personal.telegram}
              />
              <ContactItem
                icon={Globe}
                text="Portfolio"
                href={personal.portfolio}
              />
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
