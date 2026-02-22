import { Link } from "react-router-dom";
import privadaPortalesLogo from "@/assets/projects/privada-portales-logo.png";
import { ArrowLeft, Phone, Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { to: "/", label: "Inicio" },
  { to: "/proyecto/niua", label: "NIUA" },
  { to: "/proyecto/belgica", label: "Bélgica" },
  { to: "/proyecto/chapultepec", label: "Chapultepec" },
  { to: "/proyecto/antillas", label: "Antillas" },
  { to: "/proyecto/unico-privee", label: "Único Privée" },
];

const PrivadaPortalesNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="absolute top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link
          to="/#desarrollos"
          className="flex items-center gap-2 text-white/90 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="hidden sm:inline font-light tracking-wider">Volver</span>
        </Link>

        <div className="absolute left-1/2 -translate-x-1/2">
          <Link to="/proyecto/privada-portales" className="flex items-center">
            <img src={privadaPortalesLogo} alt="Privada Portales" className="h-10 md:h-12" />
          </Link>
        </div>

        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-white/90 hover:text-white transition-colors font-light tracking-wide text-sm"
            >
              {link.label}
            </Link>
          ))}
          <a
            href="tel:+525591613242"
            className="flex items-center gap-2 text-white/90 hover:text-white transition-colors"
          >
            <Phone className="w-4 h-4" />
          </a>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-white/90 hover:text-white transition-colors"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-full left-0 right-0 bg-[hsl(30,25%,25%)]/95 backdrop-blur-md py-6 px-6 space-y-4"
          >
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setIsOpen(false)}
                className="block w-full text-left text-white/90 hover:text-white transition-colors font-light tracking-wide"
              >
                {link.label}
              </Link>
            ))}
            <a
              href="tel:+525591613242"
              className="flex items-center gap-2 text-white/90 hover:text-white transition-colors pt-2 border-t border-white/20"
            >
              <Phone className="w-4 h-4" />
              <span className="font-light tracking-wide">Llamar</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default PrivadaPortalesNavbar;
