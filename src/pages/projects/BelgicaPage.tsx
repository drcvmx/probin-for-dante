import { motion } from "framer-motion";
import { MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getProjectBySlug } from "@/data/projects";
import BelgicaNavbar from "@/components/projects/belgica/BelgicaNavbar";
import BelgicaDescription from "@/components/projects/belgica/BelgicaDescription";
import BelgicaGallery from "@/components/projects/belgica/BelgicaGallery";
import BelgicaZone from "@/components/projects/belgica/BelgicaZone";
import BelgicaTypologies from "@/components/projects/belgica/BelgicaTypologies";
import BelgicaParking from "@/components/projects/belgica/BelgicaParking";
import BelgicaContactForm from "@/components/projects/belgica/BelgicaContactForm";
import BelgicaFooter from "@/components/projects/belgica/BelgicaFooter";

// Import Josefin Sans for Art Deco typography
const fontLink = document.createElement("link");
fontLink.href = "https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@200;300;400;500&display=swap";
fontLink.rel = "stylesheet";
document.head.appendChild(fontLink);

const BelgicaPage = () => {
  const project = getProjectBySlug("belgica");

  if (!project) {
    return <div className="min-h-screen flex items-center justify-center">Proyecto no encontrado</div>;
  }

  return (
    <div className="min-h-screen">
      <BelgicaNavbar />

      {/* Hero Section */}
      <section 
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{ backgroundColor: "hsl(25, 85%, 52%)" }}
      >
        {/* Geometric pattern overlay */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(135deg, transparent 45%, hsl(25, 70%, 45%) 45%, hsl(25, 70%, 45%) 55%, transparent 55%),
              linear-gradient(-135deg, transparent 45%, hsl(25, 70%, 45%) 45%, hsl(25, 70%, 45%) 55%, transparent 55%)
            `,
            backgroundSize: "60px 60px"
          }}
        />

        {/* Main content */}
        <div className="relative z-10 text-center px-4 md:px-6">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white text-4xl md:text-6xl lg:text-7xl mb-6 font-light tracking-wider"
            style={{ fontFamily: "'Josefin Sans', sans-serif" }}
          >
            PREVENTA EXCLUSIVA.
            <br />
            TU MEJOR INVERSIÓN
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center justify-center gap-2 text-white/90 mb-4"
          >
            <MapPin className="w-5 h-5" />
            <span className="font-light tracking-wide">{project.location}</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-center mb-8"
          >
            <p className="text-white/70 text-sm tracking-wide mb-1">Departamentos desde:</p>
            <p className="text-white text-3xl font-bold tracking-wide">$4,600,000 MXN</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button
              size="lg"
              className="bg-white text-[hsl(25,85%,52%)] hover:bg-white/90 font-light tracking-wider"
              onClick={() => document.querySelector("#contacto")?.scrollIntoView({ behavior: "smooth" })}
            >
              Solicitar Información
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white bg-transparent hover:bg-white/10 font-light tracking-wider"
            >
              <Phone className="w-4 h-4 mr-2" />
              WhatsApp
            </Button>
          </motion.div>
        </div>

        {/* Logo bottom right */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="absolute bottom-12 right-12 hidden md:block"
        >
          <div className="text-white text-right">
            <div 
              className="text-sm tracking-[0.3em] font-light mb-1"
              style={{ 
                fontFamily: "'Josefin Sans', sans-serif",
                writingMode: "vertical-rl",
                textOrientation: "mixed",
                transform: "rotate(180deg)"
              }}
            >
              BÉLGICA
            </div>
            <div className="text-4xl font-light">1122</div>
          </div>
        </motion.div>
      </section>

      <BelgicaDescription />
      <BelgicaGallery />
      <BelgicaTypologies />
      <BelgicaParking />
      <BelgicaZone />
      <BelgicaContactForm />
      <BelgicaFooter />
    </div>
  );
};

export default BelgicaPage;
