import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const sections = [
  { id: "intro", label: "Introducción" },
  { id: "team", label: "Equipo" },
  { id: "plans", label: "Planes" },
  { id: "rules", label: "Reglas" },
  { id: "metrics", label: "Métricas" },
  { id: "pipeline", label: "Pipeline" },
  { id: "system", label: "Sistema" },
  { id: "cadence", label: "Cadencia" },
  { id: "scorecard", label: "Scorecard" },
  { id: "roadmap", label: "Roadmap" },
  { id: "closing", label: "Cierre" },
];

const PitchNavDots = () => {
  const [activeSection, setActiveSection] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 2;
      const sectionElements = sections.map((_, index) => {
        const element = document.getElementById(`pitch-slide-${index}`);
        return element ? element.offsetTop : 0;
      });

      for (let i = sectionElements.length - 1; i >= 0; i--) {
        if (scrollPosition >= sectionElements[i]) {
          setActiveSection(i);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (index: number) => {
    const element = document.getElementById(`pitch-slide-${index}`);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.nav
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1, duration: 0.5 }}
      className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-3"
    >
      {sections.map((section, index) => (
        <motion.button
          key={section.id}
          onClick={() => scrollToSection(index)}
          className="group relative flex items-center justify-end"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="absolute right-6 px-3 py-1 bg-navy-dark text-white text-xs font-medium rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            {section.label}
          </span>
          <motion.div
            className={`w-2.5 h-2.5 rounded-full border-2 transition-all duration-300 ${
              activeSection === index
                ? "bg-primary border-primary scale-125"
                : "bg-transparent border-muted-foreground/40 hover:border-primary"
            }`}
            animate={{
              scale: activeSection === index ? 1.25 : 1,
            }}
          />
        </motion.button>
      ))}
    </motion.nav>
  );
};

export default PitchNavDots;
