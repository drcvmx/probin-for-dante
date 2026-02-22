import { motion } from "framer-motion";
import { MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getProjectBySlug } from "@/data/projects";
import PrivadaPortalesNavbar from "@/components/projects/privada-portales/PrivadaPortalesNavbar";
import PrivadaPortalesDescription from "@/components/projects/privada-portales/PrivadaPortalesDescription";
import PrivadaPortalesGallery from "@/components/projects/privada-portales/PrivadaPortalesGallery";
import PrivadaPortalesAmenities from "@/components/projects/privada-portales/PrivadaPortalesAmenities";
import PrivadaPortalesTypologies from "@/components/projects/privada-portales/PrivadaPortalesTypologies";
import PrivadaPortalesParking from "@/components/projects/privada-portales/PrivadaPortalesParking";
import PrivadaPortalesFeatures from "@/components/projects/privada-portales/PrivadaPortalesFeatures";
import PrivadaPortalesZone from "@/components/projects/privada-portales/PrivadaPortalesZone";
import PrivadaPortalesContactForm from "@/components/projects/privada-portales/PrivadaPortalesContactForm";
import PrivadaPortalesFooter from "@/components/projects/privada-portales/PrivadaPortalesFooter";

// Import Playfair Display for elegant serif typography
const fontLink = document.createElement("link");
fontLink.href = "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,700;1,400;1,500&display=swap";
fontLink.rel = "stylesheet";
document.head.appendChild(fontLink);

const PrivadaPortalesPage = () => {
  const project = getProjectBySlug("privada-portales");

  if (!project) {
    return <div className="min-h-screen flex items-center justify-center">Proyecto no encontrado</div>;
  }

  return (
    <div className="min-h-screen">
      <PrivadaPortalesNavbar />

      {/* Hero Section - Dark elegant with warm tones */}
      <section 
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{ backgroundColor: "hsl(30, 15%, 15%)" }}
      >
        {/* Background image with overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${project.heroImage})` }}
        />
        <div 
          className="absolute inset-0"
          style={{ background: "linear-gradient(to left, hsl(30, 15%, 10%, 0.7) 30%, hsl(30, 15%, 10%, 0.3) 100%)" }}
        />

        {/* Main content */}
        <div className="relative z-10 text-center px-4 md:px-6">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white text-4xl md:text-6xl lg:text-7xl mb-2 tracking-[0.15em] font-light"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            PRIVADA
            <br />
            PORTALES
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="text-white/60 text-sm md:text-base tracking-[0.3em] mb-8"
          >
            PORTALES SUR · COYOACÁN
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex items-center justify-center gap-2 text-white/90 mb-6"
          >
            <MapPin className="w-5 h-5" />
            <span className="font-light tracking-wide">{project.location}</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="text-center mb-10"
          >
            <p className="text-white/60 text-sm tracking-wider mb-1">Departamentos desde:</p>
            <p
              className="text-white text-3xl md:text-4xl font-bold"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {project.priceFrom} MXN
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button
              size="lg"
              className="bg-white/10 backdrop-blur-sm border border-white/30 text-white hover:bg-white/20 font-light tracking-wider"
              onClick={() => document.querySelector("#contacto")?.scrollIntoView({ behavior: "smooth" })}
            >
              Solicitar Información
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/30 text-white bg-transparent hover:bg-white/10 font-light tracking-wider"
              asChild
            >
              <a href="https://wa.me/525591613242" target="_blank" rel="noopener noreferrer">
                <Phone className="w-4 h-4 mr-2" />
                WhatsApp
              </a>
            </Button>
          </motion.div>
        </div>

        {/* Tagline bottom center */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 font-light tracking-wide text-sm italic"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Elegancia en cada detalle
        </motion.p>
      </section>

      <PrivadaPortalesDescription />
      
      <PrivadaPortalesAmenities />
      <PrivadaPortalesTypologies />
      <PrivadaPortalesParking />
      <PrivadaPortalesFeatures />
      <PrivadaPortalesZone />
      <PrivadaPortalesContactForm />
      <PrivadaPortalesFooter />
    </div>
  );
};

export default PrivadaPortalesPage;
