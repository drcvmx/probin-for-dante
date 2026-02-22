import { Link } from "react-router-dom";

const PrivadaPortalesFooter = () => {
  return (
    <footer className="py-12 px-6 text-white" style={{ backgroundColor: "hsl(30, 15%, 12%)" }}>
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <span 
              className="text-xl tracking-[0.2em] font-light"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              PRIVADA PORTALES
            </span>
          </div>

          <div className="flex gap-8">
            <Link to="/#desarrollos" className="text-white/80 hover:text-white transition-colors font-light tracking-wide">
              Otros Desarrollos
            </Link>
            <a href="#contacto" className="text-white/80 hover:text-white transition-colors font-light tracking-wide">
              Contacto
            </a>
          </div>

          <p className="text-white/60 text-sm font-light">
            © 2025 Probin Real Estate
          </p>
        </div>
      </div>
    </footer>
  );
};

export default PrivadaPortalesFooter;
