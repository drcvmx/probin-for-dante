import { useState, useEffect } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "@/assets/logo.png";
import { projects, getProjectBySlug, Project } from "@/data/projects";
import { useProjectVisibilityMap } from "@/hooks/useProjectVisibility";

const navLinks = [
  { name: "INICIO", href: "/" },
  { name: "ASESORÍA INMOBILIARIA", href: "/#cta" },
  { name: "CONTACTO", href: "/#footer" },
];

interface NavbarProps {
  currentProject?: Project | null;
}

const Navbar = ({ currentProject }: NavbarProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProjectsOpen, setIsProjectsOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";
  const isProjectPage = !!currentProject;
  const { isVisible } = useProjectVisibilityMap();

  const visibleProjects = projects.filter((p) => isVisible(p.slug));

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    setIsMobileMenuOpen(false);
    if (href.startsWith("/#")) {
      const elementId = href.replace("/#", "");
      if (isHome) {
        e.preventDefault();
        document.getElementById(elementId)?.scrollIntoView({ behavior: "smooth" });
      }
      // If not on home, Link will navigate to /#section and ScrollToTop + hash will handle it
    }
  };

  // Dynamic colors based on project theme
  const projectPrimaryColor = currentProject ? `hsl(${currentProject.theme.primary})` : undefined;
  const projectForegroundColor = currentProject ? `hsl(${currentProject.theme.primaryForeground})` : undefined;

  const getNavbarStyles = () => {
    if (isScrolled) {
      if (currentProject) {
        return {
          backgroundColor: projectPrimaryColor,
          backdropFilter: "blur(8px)",
        };
      }
      return {};
    }
    return {};
  };

  const textColorClass = isScrolled 
    ? (currentProject ? "text-white" : "text-foreground")
    : (isHome || isProjectPage ? "text-white" : "text-foreground");

  const logoFilter = !isScrolled && (isHome || isProjectPage) 
    ? "brightness-0 invert" 
    : (isScrolled && currentProject ? "brightness-0 invert" : "");

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled && !currentProject
          ? "bg-background/95 backdrop-blur-md shadow-navbar"
          : !isScrolled
          ? "bg-transparent"
          : "shadow-navbar"
      }`}
      style={isScrolled && currentProject ? getNavbarStyles() : undefined}
    >
      <div className="container-custom px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between relative">
          {/* Logo - Centrado en móvil */}
          <Link 
            to={currentProject ? `/proyecto/${currentProject.slug}` : "/"} 
            className="absolute left-1/2 -translate-x-1/2 lg:relative lg:left-0 lg:translate-x-0 flex items-center gap-3"
          >
            <img 
              src={logo} 
              alt={currentProject ? currentProject.name : "PROBIN Real Estate"} 
              className={`h-[50px] md:h-12 transition-all duration-300 ${logoFilter}`}
            />
            {currentProject && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className={`hidden sm:block text-xl font-bold tracking-wide ${textColorClass}`}
                style={isScrolled && currentProject ? { color: projectForegroundColor } : undefined}
              >
                {currentProject.name}
              </motion.span>
            )}
          </Link>

          {/* Spacer para mantener el layout en móvil */}
          <div className="lg:hidden w-10" />

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <Link
              to="/"
              className={`text-sm font-medium tracking-wide transition-colors duration-300 hover:opacity-80 ${textColorClass}`}
            >
              INICIO
            </Link>

            {/* Desarrollos Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setIsProjectsOpen(true)}
              onMouseLeave={() => setIsProjectsOpen(false)}
            >
              <button
                className={`flex items-center gap-1 text-sm font-medium tracking-wide transition-colors duration-300 hover:opacity-80 ${textColorClass}`}
              >
                DESARROLLOS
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
                    {visibleProjects.map((project) => (
                      <Link
                        key={project.id}
                        to={`/proyecto/${project.slug}`}
                        className={`flex items-center gap-3 px-4 py-3 hover:bg-muted transition-colors group ${
                          currentProject?.id === project.id ? "bg-muted" : ""
                        }`}
                      >
                        <div
                          className={`w-3 h-3 rounded-full ${currentProject?.id === project.id ? "ring-2 ring-offset-1" : ""}`}
                          style={{ 
                            backgroundColor: `hsl(${project.theme.primary})`,
                          }}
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
              <Link
                key={link.name}
                to={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`text-sm font-medium tracking-wide transition-colors duration-300 hover:opacity-80 ${textColorClass}`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden p-2 ${textColorClass}`}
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
                  INICIO
                </Link>

                {/* Mobile Projects Submenu */}
                <div className="border-t border-border pt-2 mt-2">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
                    Desarrollos
                  </p>
                  {visibleProjects.map((project) => (
                    <Link
                      key={project.id}
                      to={`/proyecto/${project.slug}`}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`flex items-center gap-3 py-2 text-sm font-medium transition-colors ${
                        currentProject?.id === project.id 
                          ? "text-primary" 
                          : "text-foreground hover:text-primary"
                      }`}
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
                    <Link
                      key={link.name}
                      to={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className="text-sm font-medium text-foreground hover:text-primary transition-colors py-2 block"
                    >
                      {link.name}
                    </Link>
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

export default Navbar;
