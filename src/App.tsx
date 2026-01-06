import React from "react";
import { useActiveSection } from "./hooks/useActiveSection";
import {
  Hero,
  ProjectGrid,
  TimelineSection,
  Footer,
} from "./components/PortfolioSections";
import Navbar from "./components/Navbar";

const App: React.FC = () => {
  const sections = ["home", "projects", "about"];
  const active = useActiveSection(sections);

  return (
    <div className="bg-[#0F1624] text-white selection:bg-purple-500/30 font-inter antialiased min-h-screen">
      <Navbar active={active} />

      <main>
        <Hero />
        <ProjectGrid />
        <TimelineSection />
      </main>

      <Footer />
    </div>
  );
};

export default App;
