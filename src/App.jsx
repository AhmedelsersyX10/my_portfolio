import { useState } from "react";
import { ThemeProvider } from "@/context/ThemeContext";
import { LocaleProvider } from "@/context/LocaleContext";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/sections/HeroSection";
import AppStageSection from "@/sections/AppStageSection";
import ProjectsCatalogSection from "@/sections/ProjectsCatalogSection";
import ProjectBlueprintSection from "@/sections/ProjectBlueprintSection";
import ProfileSection from "@/sections/ProfileSection";
import ContactSection from "@/sections/ContactSection";
import ProjectCaseStudyModal from "@/components/projects/ProjectCaseStudyModal";

function PortfolioShell() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <Header />
      <main>
        <HeroSection />
        <AppStageSection onOpenCaseStudy={setSelectedProject} />
        <ProjectsCatalogSection onOpenCaseStudy={setSelectedProject} />
        <ProjectBlueprintSection onOpenCaseStudy={setSelectedProject} />
        <ProfileSection />
        <ContactSection />
      </main>
      <Footer />
      <ProjectCaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LocaleProvider>
        <PortfolioShell />
      </LocaleProvider>
    </ThemeProvider>
  );
}
