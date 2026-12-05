import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { AchievementsSection } from './components/AchievementsSection';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { Footer } from './components/Footer';
import { GrowthJourneySection } from './components/GrowthJourneySection';
import { HeroSection } from './components/HeroSection';
import { InnovationLabSection } from './components/InnovationLabSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#080D1B] text-[#F8FAFC]">
        <Navbar />
        <main id="main-content">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <InnovationLabSection />
          <GrowthJourneySection />
          <EducationSection />
          <AchievementsSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
