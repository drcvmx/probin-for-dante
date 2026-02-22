import { motion } from "framer-motion";
import { MapPin, Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { projects } from "@/data/projects";
import { ProjectThemeProvider } from "@/contexts/ProjectThemeContext";
import UnicoPriveeNavbar from "@/components/projects/unico-privee/UnicoPriveeNavbar";
import UnicoPriveeFooter from "@/components/projects/unico-privee/UnicoPriveeFooter";
import UnicoPriveeGallery from "@/components/projects/unico-privee/UnicoPriveeGallery";
import UnicoPriveeDepartments from "@/components/projects/unico-privee/UnicoPriveeDepartments";
import UnicoPriveeAmenities from "@/components/projects/unico-privee/UnicoPriveeAmenities";
import UnicoPriveeContactForm from "@/components/projects/unico-privee/UnicoPriveeContactForm";
import UnicoPriveeDescription from "@/components/projects/unico-privee/UnicoPriveeDescription";
import UnicoPriveeZone from "@/components/projects/unico-privee/UnicoPriveeZone";

const project = projects.find(p => p.id === "unico-privee")!;

const UnicoPriveePage = () => {
  return (
    <ProjectThemeProvider theme={project.theme}>
      <UnicoPriveeNavbar />
      
      <main className="min-h-screen">
        {/* Hero Section */}
        <section 
          className="relative min-h-screen flex items-center justify-center overflow-hidden"
          style={{ backgroundColor: `hsl(${project.theme.primary})` }}
        >
          {/* Diamond pattern overlay */}
          <div className="absolute inset-0 opacity-5">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
              <pattern id="diamonds" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                <rect x="10" y="0" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="0.3" transform="rotate(45 10 5)" className="text-white" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#diamonds)" />
            </svg>
          </div>

          <div className="relative z-10 container-custom section-padding text-center pt-24">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="max-w-4xl mx-auto space-y-8"
            >
              {/* Logo */}
              {project.logo && (
                <motion.img
                  src={project.logo}
                  alt={project.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 }}
                  className="h-32 md:h-40 mx-auto"
                />
              )}

              {/* Tagline */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-3xl md:text-5xl font-light italic max-w-xl mx-auto leading-relaxed"
                style={{ color: `hsl(${project.theme.accent})` }}
              >
                {project.tagline}
              </motion.h1>

              {/* Status Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
              >
                <Badge 
                  className="text-sm px-4 py-1 italic"
                  style={{ 
                    backgroundColor: `hsl(${project.theme.accent})`,
                    color: `hsl(${project.theme.primary})`
                  }}
                >
                  {project.status}
                </Badge>
              </motion.div>

              {/* Location */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="flex items-center justify-center gap-2"
                style={{ color: `hsl(${project.theme.accent} / 0.8)` }}
              >
                <MapPin size={20} />
                <span className="text-lg">{project.address || project.location}</span>
              </motion.div>

              {/* Price */}
              {project.priceFrom && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7, duration: 0.8 }}
                  className="space-y-1"
                >
                  <p className="text-sm" style={{ color: `hsl(${project.theme.accent} / 0.7)` }}>
                    Departamentos desde:
                  </p>
                  <p 
                    className="font-bold text-4xl"
                    style={{ color: `hsl(${project.theme.accent})` }}
                  >
                    {project.priceFrom} MXN
                  </p>
                </motion.div>
              )}

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="flex flex-col sm:flex-row gap-4 justify-center pt-4"
              >
                <Button
                  size="lg"
                  className="text-lg"
                  style={{
                    backgroundColor: `hsl(${project.theme.accent})`,
                    color: `hsl(${project.theme.primary})`,
                  }}
                  onClick={() => document.querySelector("#contacto")?.scrollIntoView({ behavior: "smooth" })}
                >
                  <Phone className="mr-2" size={20} />
                  Solicitar Información
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="text-lg"
                  style={{
                    borderColor: `hsl(${project.theme.accent})`,
                    color: `hsl(${project.theme.accent})`,
                  }}
                  onClick={() => window.open("https://wa.me/5255916132421", "_blank")}
                >
                  <MessageCircle className="mr-2" size={20} />
                  WhatsApp
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Description Section */}
        <UnicoPriveeDescription />

        {/* Departments Section */}
        <UnicoPriveeDepartments />

        {/* Gallery */}
        <UnicoPriveeGallery />

        {/* Amenities Section */}
        <UnicoPriveeAmenities />

        {/* Zone Section */}
        <UnicoPriveeZone />

        {/* Contact Form Section */}
        <UnicoPriveeContactForm />

        <UnicoPriveeFooter />
      </main>
    </ProjectThemeProvider>
  );
};

export default UnicoPriveePage;
