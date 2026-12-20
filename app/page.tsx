"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import StatsMarquee from "@/components/StatsMarquee";
import About from "@/components/About";
import SkillsMarquee from "@/components/SkillsMarquee";
import Experience from "@/components/Experience";
import EducationAccolades from "@/components/EducationAccolades";
import SkillsTools from "@/components/SkillsTools";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ProjectModal, { ProjectData } from "@/components/ProjectModal";
import ResumeModal from "@/components/ResumeModal";
import Toast from "@/components/Toast";

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  return (
    <main style={{ minHeight: "100vh", position: "relative" }}>
      <Header onOpenResume={() => setIsResumeOpen(true)} />

      <Hero />

      <StatsMarquee />

      <About />

      <SkillsMarquee />

      <Experience onOpenResume={() => setIsResumeOpen(true)} />

      <SkillsTools />

      <Projects onSelectProject={(p) => setSelectedProject(p)} />

      <EducationAccolades onOpenResume={() => setIsResumeOpen(true)} />

      <Contact onShowToast={(msg) => setToastMessage(msg)} />

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

      {toastMessage && (
        <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
      )}
    </main>
  );
}
