import Navigation from "./components/organisms/Navigation";
import HeroSection from "./components/organisms/HeroSection";
import AboutMeSection from "./components/organisms/AboutMeSection";
import ExperienceSection from "./components/organisms/ExperienceSection";
import ServicesSection from "./components/organisms/ServicesSection";
import TechnologiesSection from "./components/organisms/TechnologiesSection";
import ProjectsSection from "./components/organisms/ProjectsSection";
import ContactForm from "./components/organisms/ContactForm";
import Footer from "./components/organisms/Footer";

// Los textos, links, tecnologías y proyectos se editan en src/data/profile.js
function App() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#0f1117] text-white">
      {/* Solo aparece al pulsar Tab: permite saltar el menú e ir directo al contenido */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-[var(--blue-hover)] focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Navigation />
      <main id="main">
        <HeroSection />
        <AboutMeSection />
        <ExperienceSection />
        <ServicesSection />
        <TechnologiesSection />
        <ProjectsSection />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;
