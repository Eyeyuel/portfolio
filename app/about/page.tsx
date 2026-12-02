import type { Metadata } from "next";
import AboutPageContent from "@/components/about-page-content";
import { DotSquare } from "@/components/dot-square";
import { IncompleteSquare } from "@/components/incomplete-square";
import SimpleCard from "@/components/simple-card";
import TextWithBorder from "@/components/text-with-border";
import Title from "@/components/title";
import { resumeData } from "@/data/resume";

export const metadata: Metadata = {
  title: "About | Eyuel Teklu",
  description:
    "Learn more about Eyuel Teklu—Full-Stack Developer specializing in React, Next.js, NestJS, AI integrations, and mobile apps.",
};

const AboutPage = () => {
  return (
    <div className="space-y-16">
      <IncompleteSquare className="top-[33vh] right-0 h-30 w-[60px] border-r-0" />
      <IncompleteSquare className="top-[130vh] left-0 h-30 w-[50px] border-l-0" />
      <DotSquare col={3} row={4} className="top-[50vh] left-2 grid-cols-3" />
      <DotSquare col={3} row={5} className="top-[90vh] right-0 grid-cols-3" />
      <DotSquare col={4} row={5} className="top-[170vh] right-0 grid-cols-4" />

      <AboutPageContent />

      <section>
        <Title>skills</Title>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {resumeData.skills.map((category) => (
            <SimpleCard
              key={category.name}
              title={category.name}
              description={category.skills.join(", ")}
            />
          ))}
        </div>
      </section>

      <section>
        <Title>my-fun-facts</Title>
        <div>
          {resumeData.about.funFacts.map((fact) => (
            <TextWithBorder key={fact}>{fact}</TextWithBorder>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
