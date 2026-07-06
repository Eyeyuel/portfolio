import type { Metadata } from "next";
import { resumeData } from "@/data/resume";
import { ResumeActions } from "@/components/resume/ResumeActions";
import { ResumeHero } from "@/components/resume/ResumeHero";
import { ResumeSummary } from "@/components/resume/ResumeSummary";
import { ResumeSkills } from "@/components/resume/ResumeSkills";
import { ResumeExperience } from "@/components/resume/ResumeExperience";
import { ResumeProjects } from "@/components/resume/ResumeProjects";
import { ResumeEducation } from "@/components/resume/ResumeEducation";
import { ResumeLanguages } from "@/components/resume/ResumeLanguages";
import { ResumeInterests } from "@/components/resume/ResumeInterests";
import { IncompleteSquare } from "@/components/incomplete-square";
import { DotSquare } from "@/components/dot-square";

export const metadata: Metadata = {
  title: "Resume | Eyuel Teklu",
  description: "Professional resume of Eyuel Teklu, Full‑Stack Developer",
};

export default function ResumePage() {
  // Replace with your actual PDF / Google Doc links
  const resumeDownloadUrl =
    "https://docs.google.com/document/d/1uplA1SyONaVfGoNGC-w-uUoT1lNe96qeW9tbldG-kOc/export?format=pdf";
  const resumeViewUrl =
    "https://docs.google.com/document/d/1uplA1SyONaVfGoNGC-w-uUoT1lNe96qeW9tbldG-kOc/preview";

  return (
    <main className="min-h-screen bg-background/60 backdrop-blur-[2px]">
      {/* <div className="hidden lg:block">
        <IncompleteSquare className="top-[60vh] right-0 border-r-0" />
        <IncompleteSquare className="top-[120vh] right-0 h-30 w-[60px] border-r-0" />
        <IncompleteSquare className="top-[230vh] left-0 h-30 w-[50px] border-l-0" />
        <DotSquare col={4} className="top-[257vh] right-0 grid-cols-4" />
        <DotSquare col={4} className="top-[65vh] left-0 grid-cols-4" />
        <DotSquare col={2} row={4} className="top-[110vh] left-0 grid-cols-2" />
      </div> */}
      <ResumeActions resumeUrl={resumeDownloadUrl} viewUrl={resumeViewUrl} />
      <ResumeHero personal={resumeData.personal} />
      <ResumeSummary summary={resumeData.summary} />
      <ResumeSkills skills={resumeData.skills} />
      <ResumeExperience experience={resumeData.experience} />
      <ResumeProjects projects={resumeData.projects} />
      <ResumeEducation education={resumeData.education} />
      <ResumeLanguages languages={resumeData.languages} />
      <ResumeInterests interests={resumeData.interests} />
    </main>
  );
}
