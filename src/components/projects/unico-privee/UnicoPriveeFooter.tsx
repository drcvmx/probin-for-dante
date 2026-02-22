import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Instagram, Facebook } from "lucide-react";
import { projects } from "@/data/projects";

const project = projects.find(p => p.id === "unico-privee")!;
const otherProjects = projects.filter(p => p.id !== "unico-privee");

const UnicoPriveeFooter = () => {
  return (
    <footer 
      className="py-12 md:py-16"
      style={{ backgroundColor: `hsl(${project.theme.primary})` }}
    >
      <div className="container-custom px-6 md:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {/* Logo & Description */}
          <div className="space-y-4">
            {project.logo && (
              <img 
                src={project.logo} 
                alt={project.name} 
                className="h-20"
              />
            )}
            <p 
              className="text-sm leading-relaxed opacity-80"
              style={{ color: `hsl(${project.theme.accent})` }}
            >
              {project.description}
            </p>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 
              className="font-semibold text-lg"
              style={{ color: `hsl(${project.theme.accent})` }}
            >
              Contacto
            </h4>
            <div className="space-y-3">
              <a 
                href="tel:+5255916132421"
                className="flex items-center gap-3 transition-colors hover:opacity-80"
                style={{ color: `hsl(${project.theme.accent} / 0.8)` }}
              >
                <Phone size={18} />
                <span>+52 55 9161 3242</span>
              </a>
              <a 
                href="mailto:probinrealestate@gmail.com"
                className="flex items-center gap-3 transition-colors hover:opacity-80"
                style={{ color: `hsl(${project.theme.accent} / 0.8)` }}
              >
                <Mail size={18} />
                <span>probinrealestate@gmail.com</span>
              </a>
              <div 
                className="flex items-start gap-3"
                style={{ color: `hsl(${project.theme.accent} / 0.8)` }}
              >
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <span className="text-sm">{project.address}</span>
              </div>
            </div>
          </div>

          {/* Other Projects */}
          <div className="space-y-4">
            <h4 
              className="font-semibold text-lg"
              style={{ color: `hsl(${project.theme.accent})` }}
            >
              Otros Desarrollos
            </h4>
            <div className="space-y-2">
              {otherProjects.map((proj) => (
                <Link
                  key={proj.id}
                  to={`/proyecto/${proj.slug}`}
                  className="block transition-colors hover:opacity-80"
                  style={{ color: `hsl(${project.theme.accent} / 0.8)` }}
                >
                  {proj.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Social */}
          <div className="space-y-4">
            <h4 
              className="font-semibold text-lg"
              style={{ color: `hsl(${project.theme.accent})` }}
            >
              Síguenos
            </h4>
            <div className="flex gap-4">
              <a 
                href="https://www.instagram.com/probinrealestate/" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                style={{ 
                  backgroundColor: `hsl(${project.theme.accent} / 0.1)`,
                  color: `hsl(${project.theme.accent})`
                }}
              >
                <Instagram size={20} />
              </a>
              <a 
                href="https://www.facebook.com/p/Probin-Real-Estate-100076063357322/" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                style={{ 
                  backgroundColor: `hsl(${project.theme.accent} / 0.1)`,
                  color: `hsl(${project.theme.accent})`
                }}
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div 
          className="mt-12 pt-8 border-t text-center text-sm"
          style={{ 
            borderColor: `hsl(${project.theme.accent} / 0.2)`,
            color: `hsl(${project.theme.accent} / 0.6)`
          }}
        >
          <p>© {new Date().getFullYear()} GDC Desarrollos. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default UnicoPriveeFooter;
