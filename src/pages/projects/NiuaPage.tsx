import { motion } from "framer-motion";
import { MapPin, Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { projects } from "@/data/projects";
import { ProjectThemeProvider } from "@/contexts/ProjectThemeContext";
import NiuaNavbar from "@/components/projects/niua/NiuaNavbar";
import NiuaFooter from "@/components/projects/niua/NiuaFooter";
import NiuaGalleryCarousel from "@/components/projects/niua/NiuaGalleryCarousel";
import NiuaAmenities from "@/components/projects/niua/NiuaAmenities";
import NiuaContactForm from "@/components/projects/niua/NiuaContactForm";
import NiuaTypologies from "@/components/projects/niua/NiuaTypologies";
import NiuaDescription from "@/components/projects/niua/NiuaDescription";

const project = projects.find(p => p.id === "niua")!;

const NiuaPage = () => {
  return (
    <ProjectThemeProvider theme={project.theme}>
      <NiuaNavbar />
      
      <main className="min-h-screen">
        {/* Hero Section */}
        <section 
          className="relative min-h-screen flex items-center justify-center overflow-hidden"
          style={{ backgroundColor: `hsl(${project.theme.primary})` }}
        >
          {/* Decorative leaf pattern overlay */}
          <div className="absolute inset-0 opacity-10">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
              <path 
                d="M50 10 Q60 30 50 50 Q40 70 50 90 M50 50 Q30 40 20 50 Q30 60 50 50 M50 50 Q70 40 80 50 Q70 60 50 50" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="0.5"
                className="text-white"
              />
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
                  className="h-24 md:h-32 mx-auto"
                />
              )}

              {/* Tagline */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-xl md:text-2xl font-light text-white/90 max-w-xl mx-auto leading-relaxed"
              >
                {project.tagline}
              </motion.p>

              {/* Status Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
              >
                <Badge 
                  className="text-sm px-4 py-1"
                  style={{ 
                    backgroundColor: `hsl(${project.theme.accent})`,
                    color: 'white'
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
                className="flex items-center justify-center gap-2 text-white/80"
              >
                <MapPin size={20} />
                <span className="text-lg">{project.locationDetail || project.location}</span>
              </motion.div>

              {/* Price */}
              {project.priceFrom && (
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7, duration: 0.8 }}
                  className="text-xl text-white"
                >
                  Desde{" "}
                  <span className="font-bold text-3xl">{project.priceFrom}</span>
                </motion.p>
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
                    color: 'white',
                  }}
                  onClick={() => document.querySelector("#contacto")?.scrollIntoView({ behavior: "smooth" })}
                >
                  <Phone className="mr-2" size={20} />
                  Solicitar Información
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="text-lg bg-white/20 border-white/80 text-white hover:bg-white hover:text-foreground backdrop-blur-sm"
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
        <NiuaDescription />

        {/* Gallery Carousel */}
        <NiuaGalleryCarousel />

        {/* Typologies Carousel */}
        <NiuaTypologies />

        {/* Amenities Section */}
        <NiuaAmenities />

        {/* Contact Form Section */}
        <NiuaContactForm />

        <NiuaFooter />
      </main>
    </ProjectThemeProvider>
  );
};

export default NiuaPage;