import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import pitchPipelineDesktop from "@/assets/pitch/pitch-pipeline-desktop.jpg";
import pitchPipelineTablet from "@/assets/pitch/pitch-pipeline-tablet.jpg";
import pitchPipelineMobile from "@/assets/pitch/pitch-pipeline-mobile.jpg";

// Project themes matching src/data/projects.ts
const projectThemes = {
  niua: {
    primary: "68 45% 52%",
    accent: "68 45% 52%",
    name: "Niua",
    location: "Del Valle, CDMX",
  },
  unicoPrivee: {
    primary: "220 45% 18%",
    accent: "35 35% 55%",
    name: "Único Privée",
    location: "Benito Juárez, CDMX",
  },
  belgica: {
    primary: "25 85% 52%",
    accent: "25 85% 52%",
    name: "Bélgica 1122",
    location: "Portales, CDMX",
  },
  puntoChapultepec: {
    primary: "220 35% 35%",
    accent: "220 35% 35%",
    name: "Punto Chapultepec",
    location: "Col Centro, Roma Norte",
  },
  pirineos: {
    primary: "75 70% 45%",
    accent: "75 70% 45%",
    name: "Pirineos 19",
    location: "Miravalle, CDMX",
  },
  emperadores: {
    primary: "75 70% 45%",
    accent: "75 70% 45%",
    name: "Emperadores 45A",
    location: "Portales Oriente, CDMX",
  },
};

const PitchPipeline = () => {
  const projects = [
    { ...projectThemes.niua, status: "Activo" },
    { ...projectThemes.unicoPrivee, status: "Activo" },
    { ...projectThemes.belgica, status: "Activo" },
    { ...projectThemes.puntoChapultepec, status: "Activo" },
    { ...projectThemes.pirineos, status: "Activo" },
    { ...projectThemes.emperadores, status: "Activo" },
  ];

  return (
    <section 
      id="pitch-slide-5" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden py-16 lg:py-24"
    >
      {/* Responsive Background Image */}
      <div className="absolute inset-0">
        <picture>
          <source media="(max-width: 640px)" srcSet={pitchPipelineMobile} />
          <source media="(max-width: 1024px)" srcSet={pitchPipelineTablet} />
          <img
            src={pitchPipelineDesktop}
            alt="Mexico City skyline with residential towers"
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </picture>
      </div>

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/60 to-black/40" />

      <div className="max-w-5xl mx-auto relative z-10 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-center mb-8 sm:mb-12"
        >
          <span className="inline-block text-xs font-semibold tracking-[0.2em] text-primary uppercase mb-4">
            Proyectos
          </span>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 drop-shadow-lg">
            Pipeline Inicial 2026
          </h2>
          <p className="text-white/80 text-base sm:text-lg max-w-2xl mx-auto drop-shadow">
            Proyectos activos con los que arrancamos el año.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {projects.map((project, index) => {
            // For Único Privée, use accent color for text
            const isUnicoPrivee = project.name === "Único Privée";
            const borderColor = `hsl(${project.primary})`;
            const badgeBg = `hsl(${project.primary} / 0.15)`;
            const badgeText = `hsl(${project.primary})`;
            
            return (
              <motion.div
                key={project.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + index * 0.08, duration: 0.4 }}
              >
                <Card 
                  className="p-4 sm:p-5 bg-white/95 backdrop-blur-sm shadow-card hover:shadow-card-hover transition-all duration-300 border-l-4"
                  style={{ borderLeftColor: borderColor }}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 
                      className="font-semibold text-sm sm:text-base"
                      style={{ color: isUnicoPrivee ? `hsl(${project.accent})` : `hsl(${project.primary})` }}
                    >
                      {project.name}
                    </h3>
                    <Badge 
                      className="text-xs border-0"
                      style={{ 
                        backgroundColor: badgeBg, 
                        color: isUnicoPrivee ? `hsl(${project.accent})` : badgeText 
                      }}
                    >
                      {project.status}
                    </Badge>
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground">{project.location}</p>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="mt-8 sm:mt-12 text-center"
        >
          <div className="inline-block bg-white/95 backdrop-blur-sm rounded-xl px-6 sm:px-8 py-3 sm:py-4">
            <p className="text-base sm:text-lg font-semibold text-navy-dark">
              6 desarrollos listos para escalar
            </p>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              Con infraestructura de marketing completa
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PitchPipeline;