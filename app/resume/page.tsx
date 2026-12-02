import type { Metadata } from "next";
import { resumeData } from "@/data/resume";
import { ResumeActions } from "@/components/resume/ResumeActions";
import { ResumeHero } from "@/components/resume/ResumeHero";
import { ResumeSummary } from "@/components/resume/ResumeSummary";
import { ResumeSkills } from "@/components/resume/ResumeSkills";
import { ResumeExperience } from "@/components/resume/ResumeExperience";
import { ResumeProjects } from "@/components/resume/ResumeProjects";
import { ResumeEducation } from "@/components/resume/ResumeEducation";
import { ResumeCertifications } from "@/components/resume/ResumeCertifications";
import { ResumeSoftSkills } from "@/components/resume/ResumeSoftSkills";
import { ResumeLanguages } from "@/components/resume/ResumeLanguages";
import { ResumeInterests } from "@/components/resume/ResumeInterests";

export const metadata: Metadata = {
  title: "Resume | Eyuel Teklu",
  description:
    "Professional resume of Eyuel Teklu, Full-Stack Developer specializing in React, Next.js, NestJS, AI integrations, and mobile development.",
};

export default function ResumePage() {
  // Note: Update Google Drive doc & public/Eyuel_Teklu_Resume.pdf before publishing
  const resumeDownloadUrl =
    "https://docs.google.com/document/d/1uplA1SyONaVfGoNGC-w-uUoT1lNe96qeW9tbldG-kOc/export?format=pdf";
  const resumeViewUrl =
    "https://docs.google.com/document/d/1uplA1SyONaVfGoNGC-w-uUoT1lNe96qeW9tbldG-kOc/preview";

  return (
    <div className="min-h-screen bg-background/60 backdrop-blur-[2px]">
      <ResumeActions resumeUrl={resumeDownloadUrl} viewUrl={resumeViewUrl} />
      <ResumeHero personal={resumeData.personal} />
      <ResumeSummary summary={resumeData.summary} />
      <ResumeExperience experience={resumeData.experience} />
      <ResumeProjects projects={resumeData.projects} />
      <ResumeSkills skills={resumeData.skills} />
      <ResumeSoftSkills softSkills={resumeData.softSkills} />
      <ResumeEducation education={resumeData.education} />
      <ResumeCertifications certifications={resumeData.certifications} />
      <ResumeLanguages languages={resumeData.languages} />
      <ResumeInterests interests={resumeData.interests} />
    </div>
  );
}
