import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X, Phone, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import chapultepecLogo from "@/assets/projects/chapultepec-logo.png";

const ChapultepecNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const projectLinks = [
    { to: "/", label: "Inicio" },
    { to: "/proyecto/niua", label: "NIUA" },
    { to: "/proyecto/belgica", label: "Bélgica" },
    { to: "/proyecto/pirineos", label: "Pirineos" },
    { to: "/proyecto/unico-privee", label: "Único Privée" },
    { to: "/proyecto/emperadores", label: "Emperadores" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[hsl(220,35%,30%)]">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20 relative">
          {/* Back Button */}
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-white/80 hover:text-white transition-colors z-10"
          >
            <ChevronLeft className="w-5 h-5" />
            <span className="hidden sm:inline text-sm">Volver</span>
          </button>

          {/* Logo - Centrado en móvil */}
          <Link 
            to="/proyecto/chapultepec" 
            className="absolute left-1/2 -translate-x-1/2 md:relative md:left-0 md:translate-x-0 flex items-center"
          >
            <img 
              src={chapultepecLogo} 
              alt="PUNTO CHAPULTEPEC" 
              className="h-[50px] md:h-12"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {projectLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-white/80 hover:text-white text-sm tracking-wider transition-colors font-light"
              >
                {link.label}
              </Link>
            ))}
            <Button
              size="sm"
              className="bg-white text-[hsl(220,35%,30%)] hover:bg-white/90"
            >
              <Phone className="w-4 h-4 mr-2" />
              Contactar
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white p-2"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden bg-[hsl(220,35%,25%)]"
            >
              <div className="py-4 space-y-2">
                {projectLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-3 text-white/80 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="px-4 pt-2">
                  <Button
                    size="sm"
                    className="w-full bg-white text-[hsl(220,35%,30%)] hover:bg-white/90"
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    Contactar
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default ChapultepecNavbar;
