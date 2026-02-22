import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, CheckCircle, Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getProjectBySlug } from "@/data/projects";
import { ProjectThemeProvider } from "@/contexts/ProjectThemeContext";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const ProjectPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = getProjectBySlug(slug || "");

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Proyecto no encontrado</h1>
          <Link to="/" className="text-primary hover:underline">
            Volver al inicio
          </Link>
        </div>
      </div>
    );
  }

  const statusColors = {
    "En Preventa": "bg-yellow-500",
    "En Construcción": "bg-blue-500",
    "Entrega Inmediata": "bg-green-500",
  };

  return (
    <ProjectThemeProvider theme={project.theme}>
      {/* Pass current project to Navbar for dynamic theming */}
      <Navbar currentProject={project} />
      
      <main className="min-h-screen">
        {/* Project Hero */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${project.heroImage})` }}
          />

          {/* Gradient Overlay with Project Theme */}
          <div
            className="absolute inset-0"
            style={{ background: project.theme.gradient }}
          />

          {/* Content */}
          <div className="relative z-10 container-custom section-padding text-center pt-24">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="max-w-4xl mx-auto space-y-6"
            >
              {/* Status Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
              >
                <Badge className={`${statusColors[project.status]} text-white text-sm px-4 py-1`}>
                  {project.status}
                </Badge>
              </motion.div>

              {/* Project Name */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="font-display text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight text-white drop-shadow-2xl"
              >
                {project.name}
              </motion.h1>

              {/* Tagline */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-2xl md:text-3xl font-light text-white/90 italic"
              >
                {project.tagline}
              </motion.p>

              {/* Location */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="flex items-center justify-center gap-2 text-white/80"
              >
                <MapPin size={20} />
                <span className="text-lg">{project.location}</span>
              </motion.div>

              {/* Price */}
              {project.priceFrom && (
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.8 }}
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
                transition={{ delay: 0.7, duration: 0.8 }}
                className="flex flex-col sm:flex-row gap-4 justify-center pt-4"
              >
                <Button
                  size="lg"
                  className="text-lg"
                  style={{
                    backgroundColor: `hsl(${project.theme.primary})`,
                    color: `hsl(${project.theme.primaryForeground})`,
                  }}
                >
                  <Phone className="mr-2" size={20} />
                  Solicitar Información
                </Button>
                <Button
                  variant="ctaWhatsapp"
                  size="lg"
                  className="text-lg"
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
        <section className="section-padding bg-background">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="space-y-6"
              >
                <h2 className="title-section text-foreground">
                  Sobre {project.name}
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  {project.description}
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {project.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle
                        size={20}
                        style={{ color: `hsl(${project.theme.primary})` }}
                      />
                      <span className="text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative rounded-2xl overflow-hidden shadow-card-hover aspect-[4/3]"
              >
                <img
                  src={project.heroImage}
                  alt={project.name}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section
          className="section-padding"
          style={{ backgroundColor: `hsl(${project.theme.primary})` }}
        >
          <div className="container-custom text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <h2
                className="title-section"
                style={{ color: `hsl(${project.theme.primaryForeground})` }}
              >
                ¿Listo para conocer {project.name}?
              </h2>
              <p
                className="text-xl max-w-2xl mx-auto"
                style={{ color: `hsl(${project.theme.primaryForeground} / 0.9)` }}
              >
                Agenda una visita y descubre tu próximo hogar
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="text-lg bg-white text-foreground hover:bg-white/90"
                >
                  Agendar Visita
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="text-lg border-white text-white hover:bg-white/10"
                >
                  Descargar Brochure
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        <Footer />
      </main>
    </ProjectThemeProvider>
  );
};

export default ProjectPage;
