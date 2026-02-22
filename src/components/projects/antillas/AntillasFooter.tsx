import { Link } from "react-router-dom";

const AntillasFooter = () => {
  return (
    <footer 
      className="py-12 px-6 text-white"
      style={{ backgroundColor: "hsl(20, 70%, 35%)" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <span 
              className="text-2xl tracking-[0.3em] font-light"
              style={{ fontFamily: "'Josefin Sans', sans-serif" }}
            >
              ANTILLAS
            </span>
            <span className="text-2xl font-light">408</span>
          </div>

          {/* Links */}
          <div className="flex gap-8">
            <Link 
              to="/#desarrollos" 
              className="text-white/80 hover:text-white transition-colors font-light tracking-wide"
            >
              Otros Desarrollos
            </Link>
            <a 
              href="#contacto" 
              className="text-white/80 hover:text-white transition-colors font-light tracking-wide"
            >
              Contacto
            </a>
          </div>

          {/* Copyright */}
          <p className="text-white/60 text-sm font-light">
            © 2024 Probin Real Estate
          </p>
        </div>
      </div>
    </footer>
  );
};

export default AntillasFooter;
