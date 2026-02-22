import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import niuaLogo from "@/assets/projects/niua-logo.png";
import { projects } from "@/data/projects";

const niuaProject = projects.find(p => p.id === "niua")!;

const navLinks = [
  { name: "INICIO", href: "/" },
  { name: "ASESORÍA", href: "/#cta" },
  { name: "CONTACTO", href: "#contacto" },
];

const NiuaNavbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProjectsOpen, setIsProjectsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    if (href.startsWith("#")) {
      const elementId = href.replace("#", "");
      document.getElementById(elementId)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "shadow-navbar"
          : "bg-transparent"
      }`}
      style={isScrolled ? { 
        backgroundColor: `hsl(${niuaProject.theme.primary})`,
        backdropFilter: "blur(8px)"
      } : undefined}
    >
      <div className="container-custom px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between relative">
          {/* Spacer para mantener layout en móvil */}
          <div className="lg:hidden w-10" />
          
          {/* NIUA Logo - Centrado en móvil */}
          <Link 
            to="/proyecto/niua" 
            className="absolute left-1/2 -translate-x-1/2 lg:relative lg:left-0 lg:translate-x-0 flex items-center"
          >
            <img 
              src={niuaLogo} 
              alt="NIUA Apartments" 
              className={`h-[50px] md:h-12 transition-all duration-300 ${
                !isScrolled ? "brightness-0 invert" : ""
              }`}
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <Link
              to="/"
              className={`text-sm font-medium tracking-wide transition-colors duration-300 hover:opacity-80 ${
                isScrolled ? "text-white" : "text-white"
              }`}
            >
              PROBIN
            </Link>

            {/* Otros Desarrollos Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setIsProjectsOpen(true)}
              onMouseLeave={() => setIsProjectsOpen(false)}
            >
              <button
                className={`flex items-center gap-1 text-sm font-medium tracking-wide transition-colors duration-300 hover:opacity-80 ${
                  isScrolled ? "text-white" : "text-white"
                }`}
              >
                OTROS DESARROLLOS
                <ChevronDown
                  size={16}
                  className={`transition-transform duration-200 ${isProjectsOpen ? "rotate-180" : ""}`}
                />
              </button>

              <AnimatePresence>
                {isProjectsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 mt-2 w-56 bg-background rounded-lg shadow-lg border border-border overflow-hidden"
                  >
                    {projects.filter(p => p.id !== "niua").map((project) => (
                      <Link
                        key={project.id}
                        to={`/proyecto/${project.slug}`}
                        className="flex items-center gap-3 px-4 py-3 hover:bg-muted transition-colors group"
                      >
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: `hsl(${project.theme.primary})` }}
                        />
                        <div>
                          <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                            {project.name}
                          </span>
                          <p className="text-xs text-muted-foreground">
                            {project.location}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {navLinks.slice(1).map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.href)}
                className={`text-sm font-medium tracking-wide transition-colors duration-300 hover:opacity-80 ${
                  isScrolled ? "text-white" : "text-white"
                }`}
              >
                {link.name}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-white"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden overflow-hidden bg-background rounded-lg mt-4 shadow-card"
            >
              <div className="flex flex-col p-4 gap-2">
                <Link
                  to="/"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-sm font-medium text-foreground hover:text-primary transition-colors py-2"
                >
                  PROBIN
                </Link>

                {/* Mobile Projects Submenu */}
                <div className="border-t border-border pt-2 mt-2">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
                    Otros Desarrollos
                  </p>
                  {projects.filter(p => p.id !== "niua").map((project) => (
                    <Link
                      key={project.id}
                      to={`/proyecto/${project.slug}`}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center gap-3 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors"
                    >
                      <div
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: `hsl(${project.theme.primary})` }}
                      />
                      {project.name}
                    </Link>
                  ))}
                </div>

                <div className="border-t border-border pt-2 mt-2">
                  {navLinks.slice(1).map((link) => (
                    <button
                      key={link.name}
                      onClick={() => handleNavClick(link.href)}
                      className="text-sm font-medium text-foreground hover:text-primary transition-colors py-2 block w-full text-left"
                    >
                      {link.name}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default NiuaNavbar;