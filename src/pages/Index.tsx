import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import CertificationsSection from "@/components/CertificationsSection";
import HackathonsSection from "@/components/HackathonsSection";
import AchievementsSection from "@/components/AchievementsSection";
import VolunteeringSection from "@/components/VolunteeringSection";
import EducationSection from "@/components/EducationSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { usePortfolioMotion } from "@/hooks/use-portfolio-motion";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

const Index = () => {
  usePortfolioMotion();
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const update = () => setShowTop(window.scrollY > 650);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div className="portfolio min-h-screen bg-background">
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <HeroSection />
        <ProjectsSection />
        <AboutSection />
        <ExperienceSection />
        <SkillsSection />
        <AchievementsSection />
        <VolunteeringSection />
        <CertificationsSection />
        <HackathonsSection />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer />
      {showTop && <a className="back-to-top" href="#home" aria-label="Back to top"><ArrowUp size={20}/></a>}
    </div>
  );
};

export default Index;
