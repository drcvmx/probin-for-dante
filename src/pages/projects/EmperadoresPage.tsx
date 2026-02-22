import { motion } from "framer-motion";
import { MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getProjectBySlug } from "@/data/projects";
import { ProjectThemeProvider } from "@/contexts/ProjectThemeContext";
import EmperadoresNavbar from "@/components/projects/emperadores/EmperadoresNavbar";
import EmperadoresDescription from "@/components/projects/emperadores/EmperadoresDescription";
import EmperadoresGallery from "@/components/projects/emperadores/EmperadoresGallery";
import EmperadoresTypology from "@/components/projects/emperadores/EmperadoresTypology";
import EmperadoresAmenities from "@/components/projects/emperadores/EmperadoresAmenities";
import EmperadoresContactForm from "@/components/projects/emperadores/EmperadoresContactForm";
import EmperadoresFooter from "@/components/projects/emperadores/EmperadoresFooter";
import emperadoresBuilding from "@/assets/projects/emperadores-building.jpg";

const EmperadoresPage = () => {
  const project = getProjectBySlug("emperadores");

  if (!project) return null;

  return (
    <ProjectThemeProvider theme={project.theme}>
      <div className="min-h-screen bg-black">
        <EmperadoresNavbar />

        {/* Hero Section */}
        <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
          {/* Background */}
          <div className="absolute inset-0">
            <img
              src={emperadoresBuilding}
              alt={project.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black" />
          </div>

          {/* Lime accent line */}
          <div className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-lime-500" />

          {/* Content */}
          <div className="relative z-10 container mx-auto px-4 md:px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-4xl mx-auto"
            >
              {/* Status Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 bg-lime-500/20 border border-lime-500/50 rounded-full px-4 py-2 mb-8"
              >
                <span className="w-2 h-2 bg-lime-500 rounded-full animate-pulse" />
                <span className="text-lime-400 text-sm font-medium">{project.status}</span>
              </motion.div>

              {/* Title */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-4"
              >
                EMPERADORES <span className="text-lime-400">45A</span>
              </motion.h1>

              {/* Tagline */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-xl md:text-2xl text-lime-400 font-light mb-6"
              >
                {project.tagline}
              </motion.p>

              {/* Location */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex items-center justify-center gap-2 text-white/70 mb-8"
              >
                <MapPin className="w-5 h-5 text-lime-400" />
                <span>{project.location}</span>
              </motion.div>

              {/* Price */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="mb-10"
              >
                <p className="text-white/60 text-sm mb-1">Desde</p>
                <p className="text-4xl md:text-5xl font-bold text-white">
                  {project.priceFrom}
                </p>
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                <Button
                  size="lg"
                  className="bg-lime-500 hover:bg-lime-600 text-black font-bold px-8"
                  onClick={() => document.querySelector("#contacto")?.scrollIntoView({ behavior: "smooth" })}
                >
                  Solicitar Información
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-lime-500/50 text-lime-400 hover:bg-lime-500/10 px-8"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Llamar Ahora
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Project Sections */}
        <EmperadoresDescription />
        <EmperadoresGallery />
        <EmperadoresTypology />
        <EmperadoresAmenities />
        <EmperadoresContactForm />
        <EmperadoresFooter />
      </div>
    </ProjectThemeProvider>
  );
};

export default EmperadoresPage;
