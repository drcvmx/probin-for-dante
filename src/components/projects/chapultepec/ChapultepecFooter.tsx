import { Link } from "react-router-dom";
import chapultepecLogo from "@/assets/projects/chapultepec-logo.png";

const ChapultepecFooter = () => {
  return (
    <footer className="py-12 px-6 bg-[hsl(220,35%,25%)]">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo */}
          <Link to="/proyecto/chapultepec">
            <img 
              src={chapultepecLogo} 
              alt="PUNTO CHAPULTEPEC" 
              className="h-12"
            />
          </Link>

          {/* Links */}
          <div className="flex flex-wrap justify-center gap-6 text-white/70">
            <a href="#" className="hover:text-white transition-colors text-sm">Inicio</a>
            <a href="#departamentos" className="hover:text-white transition-colors text-sm">Departamentos</a>
            <a href="#amenidades" className="hover:text-white transition-colors text-sm">Amenidades</a>
            <a href="#contacto" className="hover:text-white transition-colors text-sm">Contacto</a>
          </div>

          {/* Copyright */}
          <p className="text-white/50 text-sm">
            © 2024 PUNTO CHAPULTEPEC. Todos los derechos reservados.
          </p>
        </div>

        {/* Back to main site */}
        <div className="mt-8 pt-8 border-t border-white/10 text-center">
          <Link 
            to="/" 
            className="text-white/60 hover:text-white transition-colors text-sm"
          >
            ← Volver a Deca Bienes Raíces
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default ChapultepecFooter;
