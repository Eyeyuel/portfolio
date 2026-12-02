import type { Metadata } from "next";
import { DotSquare } from "@/components/dot-square";
import { IncompleteSquare } from "@/components/incomplete-square";
import ProjectCard from "@/components/project-card";
import SimpleCard from "@/components/simple-card";
import Title from "@/components/title";
import WorkTitle from "@/components/work-title";
import { resumeData } from "@/data/resume";

export const metadata: Metadata = {
  title: "Projects | Eyuel Teklu",
  description:
    "Explore full-stack systems, AI applications, Telegram bots, Android apps, and smaller builds by Eyuel Teklu.",
};

const ProjectsPage = () => {
  const featuredProjects = resumeData.projects.filter(
    (project) => project.tier === "featured",
  );
  const moreProjects = resumeData.projects.filter(
    (project) => project.tier === "more",
  );

  return (
    <div className="space-y-16">
      <IncompleteSquare className="top-[33vh] right-0 h-30 w-[60px] border-r-0" />
      <DotSquare col={4} row={4} className="top-[60vh] left-2 grid-cols-4" />

      <WorkTitle />

      <section className="mt-12 space-y-16">
        <div>
          <Title>featured-projects</Title>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {featuredProjects.map((project) => (
              <ProjectCard
                key={project.title}
                src={project.image}
                role={project.role}
                status={project.status}
                techStack={project.techStack}
                title={project.title}
                description2={project.description}
                btnText={project.githubUrl ? "github" : undefined}
                url={project.githubUrl}
                liveUrl={project.liveUrl}
              />
            ))}
          </div>
        </div>

        <div>
          <Title>smaller-and-unfinished</Title>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {moreProjects.map((project) => (
              <SimpleCard
                key={project.title}
                title={project.title}
                status={project.status}
                techStack={project.techStack}
                description={project.description}
                btnText={project.githubUrl ? "GitHub" : undefined}
                url={project.githubUrl}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProjectsPage;
