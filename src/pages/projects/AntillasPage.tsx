import { motion } from "framer-motion";
import { MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getProjectBySlug } from "@/data/projects";
import AntillasNavbar from "@/components/projects/antillas/AntillasNavbar";
import AntillasDescription from "@/components/projects/antillas/AntillasDescription";
import AntillasGallery from "@/components/projects/antillas/AntillasGallery";
import AntillasAmenities from "@/components/projects/antillas/AntillasAmenities";
import AntillasTypologies from "@/components/projects/antillas/AntillasTypologies";
import AntillasFloorPlans from "@/components/projects/antillas/AntillasFloorPlans";
import AntillasZone from "@/components/projects/antillas/AntillasZone";
import AntillasContactForm from "@/components/projects/antillas/AntillasContactForm";
import AntillasFooter from "@/components/projects/antillas/AntillasFooter";

// Import Josefin Sans for Art Deco typography
const fontLink = document.createElement("link");
fontLink.href = "https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@200;300;400;500&display=swap";
fontLink.rel = "stylesheet";
document.head.appendChild(fontLink);

const AntillasPage = () => {
  const project = getProjectBySlug("antillas");

  if (!project) {
    return <div className="min-h-screen flex items-center justify-center">Proyecto no encontrado</div>;
  }

  return (
    <div className="min-h-screen">
      <AntillasNavbar />

      {/* Hero Section */}
      <section 
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{ backgroundColor: "hsl(20, 80%, 50%)" }}
      >
        {/* Geometric pattern overlay */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(135deg, transparent 45%, hsl(20, 70%, 45%) 45%, hsl(20, 70%, 45%) 55%, transparent 55%),
              linear-gradient(-135deg, transparent 45%, hsl(20, 70%, 45%) 45%, hsl(20, 70%, 45%) 55%, transparent 55%)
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
            <p className="text-white/70 text-sm tracking-wide mb-1" style={{ fontFamily: "'Josefin Sans', sans-serif" }}>Departamentos desde:</p>
            <p className="text-white text-3xl font-bold tracking-wide" style={{ fontFamily: "'Josefin Sans', sans-serif" }}>$4,500,000 MXN</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button
              size="lg"
              className="bg-white text-[hsl(20,80%,50%)] hover:bg-white/90 font-light tracking-wider"
              onClick={() => document.querySelector("#contacto")?.scrollIntoView({ behavior: "smooth" })}
            >
              Solicitar Información
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white bg-transparent hover:bg-white/10 font-light tracking-wider"
              asChild
            >
              <a href="https://wa.me/525591613242" target="_blank" rel="noopener noreferrer">
                <Phone className="w-4 h-4 mr-2" />
                WhatsApp
              </a>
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
              ANTILLAS
            </div>
            <div className="text-4xl font-light">408</div>
          </div>
        </motion.div>

        {/* Tagline bottom center */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/80 font-light tracking-wide text-sm"
          style={{ fontFamily: "'Josefin Sans', sans-serif" }}
        >
          Un proyecto pensado en tu bienestar...
        </motion.p>
      </section>

      <AntillasDescription />
      <AntillasGallery />
      <AntillasAmenities />
      <AntillasTypologies />
      <AntillasFloorPlans />
      <AntillasZone />
      <AntillasContactForm />
      <AntillasFooter />
    </div>
  );
};

export default AntillasPage;
