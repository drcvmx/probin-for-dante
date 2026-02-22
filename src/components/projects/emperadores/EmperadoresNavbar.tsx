import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X, Phone, Mail, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import emperadoresLogo from "@/assets/projects/emperadores-logo.png";

const EmperadoresNavbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const projectLinks = [
    { to: "/", label: "Inicio" },
    { to: "/proyecto/niua", label: "NIUA" },
    { to: "/proyecto/belgica", label: "Bélgica" },
    { to: "/proyecto/chapultepec", label: "Chapultepec" },
    { to: "/proyecto/pirineos", label: "Pirineos" },
    { to: "/proyecto/unico-privee", label: "Único Privée" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-zinc-900/95 backdrop-blur-lg shadow-xl"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-20 relative">
          {/* Back Button */}
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-white/80 hover:text-lime-400 transition-colors z-10"
          >
            <ChevronLeft className="w-5 h-5" />
            <span className="hidden sm:inline text-sm">Volver</span>
          </button>

          {/* Logo - Centrado en móvil */}
          <Link 
            to="/proyecto/emperadores" 
            className="absolute left-1/2 -translate-x-1/2 lg:relative lg:left-0 lg:translate-x-0 flex items-center"
          >
            <img
              src={emperadoresLogo}
              alt="Urbana Logo"
              className="h-[50px] md:h-12 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            {projectLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-white/80 hover:text-lime-400 transition-colors text-sm font-medium tracking-wide"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Contact Icons */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:+525512345678"
              className="text-white/80 hover:text-lime-400 transition-colors"
            >
              <Phone className="w-5 h-5" />
            </a>
            <a
              href="mailto:contacto@urbana.mx"
              className="text-white/80 hover:text-lime-400 transition-colors"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-white hover:bg-lime-500/20"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-zinc-900/98 backdrop-blur-xl border-t border-lime-500/20"
          >
            <div className="container mx-auto px-4 py-6 space-y-4">
              {projectLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full text-left text-white/80 hover:text-lime-400 transition-colors py-3 text-lg font-medium border-b border-white/10"
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex gap-6 pt-4">
                <a
                  href="tel:+525512345678"
                  className="flex items-center gap-2 text-lime-400 hover:text-lime-300 transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  <span>Llamar</span>
                </a>
                <a
                  href="mailto:contacto@urbana.mx"
                  className="flex items-center gap-2 text-lime-400 hover:text-lime-300 transition-colors"
                >
                  <Mail className="w-5 h-5" />
                  <span>Email</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default EmperadoresNavbar;
