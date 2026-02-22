import { Facebook, MessageCircle, Instagram, Mail, Phone, MapPin } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import logo from "@/assets/logo.png";

const footerLinks = [
  { name: "INICIO", href: "/" },
  { name: "DESARROLLOS", href: "/#properties" },
  { name: "ASESORÍA INMOBILIARIA", href: "/#cta" },
  { name: "CONTACTO", href: "/#footer" },
];

const socialLinks = [
  { icon: Facebook, href: "https://www.facebook.com/p/Probin-Real-Estate-100076063357322/", label: "Facebook" },
  { icon: MessageCircle, href: "https://wa.me/5255916132421", label: "WhatsApp" },
  { icon: Instagram, href: "https://www.instagram.com/probinrealestate/", label: "Instagram" },
];

const Footer = () => {
  const location = useLocation();
  const isHome = location.pathname === "/";

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    if (href.startsWith("/#") && isHome) {
      e.preventDefault();
      const elementId = href.replace("/#", "");
      document.getElementById(elementId)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer id="footer" className="bg-navy-dark text-primary-foreground">
      <div className="container-custom section-padding py-12">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Left Column */}
          <div className="space-y-6">
            <img src={logo} alt="PROBIN Real Estate" className="h-12 brightness-0 invert" />
            <nav className="flex flex-wrap gap-4">
              {footerLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold">Contáctanos</h3>
            <div className="space-y-3">
              <a
                href="mailto:probinrealestate@gmail.com"
                className="flex items-center gap-3 text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              >
                <Mail size={18} />
                probinrealestate@gmail.com
              </a>
              <a
                href="tel:+5255916132421"
                className="flex items-center gap-3 text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              >
                <Phone size={18} />
                +52 55 9161 3242
              </a>
              <p className="flex items-center gap-3 text-sm text-primary-foreground/80">
                <MapPin size={18} />
                CDMX
              </p>
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary transition-colors"
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/10 text-center">
          <p className="text-sm text-primary-foreground/60">
            Las mejores ubicaciones de México con más de 30 años de experiencia
          </p>
          <p className="text-sm text-primary-foreground/40 mt-2">
            © {new Date().getFullYear()} PROBIN Real Estate. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
