import { Link } from "react-router-dom";
import emperadoresLogo from "@/assets/projects/emperadores-logo.png";

const EmperadoresFooter = () => {
  return (
    <footer className="bg-zinc-950 border-t border-lime-500/20">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-4">
            <img
              src={emperadoresLogo}
              alt="Urbana Logo"
              className="h-10 w-auto"
            />
            <div className="text-white/40 text-sm">|</div>
            <span className="text-white font-medium">EMPERADORES 45A</span>
          </div>

          <div className="flex items-center gap-8 text-sm">
            <Link to="/" className="text-white/60 hover:text-lime-400 transition-colors">
              Inicio
            </Link>
            <a href="#descripcion" className="text-white/60 hover:text-lime-400 transition-colors">
              Proyecto
            </a>
            <a href="#galeria" className="text-white/60 hover:text-lime-400 transition-colors">
              Galería
            </a>
            <a href="#contacto" className="text-white/60 hover:text-lime-400 transition-colors">
              Contacto
            </a>
          </div>

          <div className="text-white/40 text-sm">
            © {new Date().getFullYear()} Urbana. Construyendo Ideas.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default EmperadoresFooter;
