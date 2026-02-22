import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ChevronDown, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "@/data/projects";

const project = projects.find(p => p.id === "unico-privee")!;

const UnicoPriveeNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showProjects, setShowProjects] = useState(false);
  
  const otherProjects = projects.filter(p => p.id !== "unico-privee");

  return (
    <nav 
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{ backgroundColor: `hsl(${project.theme.primary})` }}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-20 relative">
          {/* Logo - Centrado en móvil */}
          <Link 
            to={`/proyecto/${project.slug}`} 
            className="absolute left-1/2 -translate-x-1/2 md:relative md:left-0 md:translate-x-0 flex items-center"
          >
            {project.logo && (
              <img 
                src={project.logo} 
                alt={project.name} 
                className="h-[70px] md:h-14"
              />
            )}
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link 
              to="/" 
              className="transition-colors"
              style={{ color: `hsl(${project.theme.accent})` }}
            >
              Inicio
            </Link>
            
            {/* Projects Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setShowProjects(true)}
              onMouseLeave={() => setShowProjects(false)}
            >
              <button 
                className="flex items-center gap-1 transition-colors"
                style={{ color: `hsl(${project.theme.accent})` }}
              >
                Otros Desarrollos
                <ChevronDown size={16} />
              </button>
              
              <AnimatePresence>
                {showProjects && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 mt-2 w-56 rounded-lg shadow-xl overflow-hidden"
                    style={{ backgroundColor: `hsl(${project.theme.primary})` }}
                  >
                    {otherProjects.map((proj) => (
                      <Link
                        key={proj.id}
                        to={`/proyecto/${proj.slug}`}
                        className="block px-4 py-3 transition-colors hover:bg-white/10"
                        style={{ color: `hsl(${project.theme.accent})` }}
                      >
                        {proj.name}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Button
              size="sm"
              style={{
                backgroundColor: `hsl(${project.theme.accent})`,
                color: `hsl(${project.theme.primary})`,
              }}
            >
              <Phone size={16} className="mr-2" />
              Contacto
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            style={{ color: `hsl(${project.theme.accent})` }}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden"
            style={{ backgroundColor: `hsl(${project.theme.primary})` }}
          >
            <div className="container-custom py-6 space-y-4">
              <Link 
                to="/" 
                className="block py-2"
                style={{ color: `hsl(${project.theme.accent})` }}
                onClick={() => setIsOpen(false)}
              >
                Inicio
              </Link>
              
              <div className="py-2">
                <p 
                  className="text-sm font-medium mb-2 opacity-60"
                  style={{ color: `hsl(${project.theme.accent})` }}
                >
                  Otros Desarrollos
                </p>
                {otherProjects.map((proj) => (
                  <Link
                    key={proj.id}
                    to={`/proyecto/${proj.slug}`}
                    className="block py-2 pl-4"
                    style={{ color: `hsl(${project.theme.accent})` }}
                    onClick={() => setIsOpen(false)}
                  >
                    {proj.name}
                  </Link>
                ))}
              </div>

              <Button
                className="w-full"
                style={{
                  backgroundColor: `hsl(${project.theme.accent})`,
                  color: `hsl(${project.theme.primary})`,
                }}
              >
                <Phone size={16} className="mr-2" />
                Contacto
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default UnicoPriveeNavbar;
