import { motion } from "framer-motion";
import { MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getProjectBySlug } from "@/data/projects";
import ChapultepecNavbar from "@/components/projects/chapultepec/ChapultepecNavbar";
import ChapultepecDescription from "@/components/projects/chapultepec/ChapultepecDescription";
import ChapultepecGallery from "@/components/projects/chapultepec/ChapultepecGallery";
import ChapultepecAmenities from "@/components/projects/chapultepec/ChapultepecAmenities";
import ChapultepecTypologies from "@/components/projects/chapultepec/ChapultepecTypologies";
import ChapultepecContactForm from "@/components/projects/chapultepec/ChapultepecContactForm";
import ChapultepecFooter from "@/components/projects/chapultepec/ChapultepecFooter";
import chapultepecBuilding1 from "@/assets/projects/chapultepec-building-1.jpg";

const ChapultepecPage = () => {
  const project = getProjectBySlug("chapultepec");

  if (!project) {
    return <div className="min-h-screen flex items-center justify-center">Proyecto no encontrado</div>;
  }

  return (
    <div className="min-h-screen">
      <ChapultepecNavbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${chapultepecBuilding1})` }}
        />
        
        {/* Overlay */}
        <div 
          className="absolute inset-0"
          style={{ 
            background: "linear-gradient(135deg, hsl(220, 35%, 25%, 0.85) 0%, hsl(220, 35%, 35%, 0.7) 100%)" 
          }}
        />

        {/* Main content */}
        <div className="relative z-10 text-center px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-6"
          >
            <h1 className="text-white text-5xl md:text-7xl lg:text-8xl mb-2 font-light tracking-[0.2em]">
              PUNTO CHAPULTEPEC
            </h1>
            <p className="text-white/80 text-lg md:text-xl tracking-[0.3em] font-light">
              RENOVACIÓN URBANA
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center justify-center gap-2 text-white/70 mb-8"
          >
            <MapPin className="w-5 h-5" />
            <span className="font-light tracking-wide">{project.location}</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-white/80 max-w-2xl mx-auto mb-10 text-lg font-light"
          >
            {project.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button
              size="lg"
              className="bg-white text-[hsl(220,35%,30%)] hover:bg-white/90 font-light tracking-wider"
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
      </section>

      <ChapultepecDescription />
      <ChapultepecGallery />
      <ChapultepecAmenities />
      <ChapultepecTypologies />
      <ChapultepecContactForm />
      <ChapultepecFooter />
    </div>
  );
};

export default ChapultepecPage;
