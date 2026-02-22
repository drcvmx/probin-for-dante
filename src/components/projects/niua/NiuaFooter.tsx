import { Facebook, MessageCircle, Instagram, Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import niuaLogo from "@/assets/projects/niua-logo.png";
import { projects } from "@/data/projects";

const niuaProject = projects.find(p => p.id === "niua")!;

const footerLinks = [
  { name: "INICIO", href: "#" },
  { name: "AMENIDADES", href: "#amenidades" },
  { name: "GALERÍA", href: "#galeria" },
  { name: "CONTACTO", href: "#contacto" },
];

const socialLinks = [
  { icon: Facebook, href: "https://www.facebook.com/p/Probin-Real-Estate-100076063357322/", label: "Facebook" },
  { icon: MessageCircle, href: "https://wa.me/5255916132421", label: "WhatsApp" },
  { icon: Instagram, href: "https://www.instagram.com/probinrealestate/", label: "Instagram" },
];

const NiuaFooter = () => {
  return (
    <footer 
      id="footer" 
      className="text-white"
      style={{ backgroundColor: `hsl(${niuaProject.theme.accent})` }}
    >
      <div className="container-custom section-padding py-12">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Left Column */}
          <div className="space-y-6">
            <img src={niuaLogo} alt="NIUA Apartments" className="h-12 brightness-0 invert" />
            <p className="text-white/80 max-w-sm">
              {niuaProject.tagline}
            </p>
            <nav className="flex flex-wrap gap-4">
              {footerLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm text-white/80 hover:text-white transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold">Contáctanos</h3>
            <div className="space-y-3">
              <a
                href="mailto:probinrealestate@gmail.com"
                className="flex items-center gap-3 text-sm text-white/80 hover:text-white transition-colors"
              >
                <Mail size={18} />
                probinrealestate@gmail.com
              </a>
              <a
                href="tel:+5255916132421"
                className="flex items-center gap-3 text-sm text-white/80 hover:text-white transition-colors"
              >
                <Phone size={18} />
                +52 55 9161 3242
              </a>
              <p className="flex items-center gap-3 text-sm text-white/80">
                <MapPin size={18} />
                {niuaProject.location}
              </p>
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Other Projects */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <p className="text-sm text-white/60 mb-4">Otros desarrollos PROBIN</p>
          <div className="flex flex-wrap gap-4">
            {projects.filter(p => p.id !== "niua").map((project) => (
              <Link
                key={project.id}
                to={`/proyecto/${project.slug}`}
                className="text-sm text-white/80 hover:text-white transition-colors flex items-center gap-2"
              >
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: `hsl(${project.theme.primary})` }}
                />
                {project.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-white/10 text-center">
          <p className="text-sm text-white/40">
            © {new Date().getFullYear()} NIUA Apartments | Un desarrollo PROBIN Real Estate
          </p>
        </div>
      </div>
    </footer>
  );
};

export default NiuaFooter;