import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import { projects } from "@/data/projects";
import { Badge } from "@/components/ui/badge";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { useIsMobile } from "@/hooks/use-mobile";

const ProjectCard = ({ project, index }: { project: typeof projects[0]; index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1, duration: 0.5 }}
    className="h-full"
  >
    <Link
      to={`/proyecto/${project.slug}`}
      className="group block relative overflow-hidden rounded-xl aspect-[4/5] card-hover"
    >
      {/* Background Image - Full visibility */}
      <img
        src={project.buildingImage || project.heroImage}
        alt={project.name}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />

      {/* Subtle bottom gradient for text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

      {/* Status Badge */}
      <div className="absolute top-4 left-4">
        <Badge
          className="text-xs font-medium backdrop-blur-sm"
          style={{
            backgroundColor: `hsl(${project.theme.primary})`,
            color: `hsl(${project.theme.primaryForeground})`,
          }}
        >
          {project.status}
        </Badge>
      </div>

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-6">
        <h3 className="font-display text-3xl md:text-4xl font-bold text-white mb-2 drop-shadow-lg">
          {project.name}
        </h3>
        <p className="text-white/90 text-sm italic mb-3 drop-shadow-md">
          {project.tagline}
        </p>
        <div className="flex items-center gap-2 text-white/80 text-sm mb-4">
          <MapPin size={14} />
          {project.location}
        </div>
        
        {project.priceFrom && (
          <p className="text-white font-semibold mb-4 drop-shadow-md">
            Desde {project.priceFrom}
          </p>
        )}

        <div 
          className="inline-flex items-center gap-2 font-medium group-hover:gap-3 transition-all duration-300 px-4 py-2 rounded-full w-fit"
          style={{ 
            backgroundColor: `hsl(${project.theme.primary})`,
            color: `hsl(${project.theme.primaryForeground})`
          }}
        >
          <span>Ver proyecto</span>
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  </motion.div>
);

const ProjectsShowcase = () => {
  const isMobile = useIsMobile();

  return (
    <section id="desarrollos" className="section-padding bg-background">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="title-section text-foreground mb-4">
            NUESTROS DESARROLLOS
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Descubre proyectos únicos diseñados para elevar tu calidad de vida
          </p>
        </motion.div>

        {isMobile ? (
          <Carousel className="w-full">
            <CarouselContent className="-ml-4">
              {projects.map((project, index) => (
                <CarouselItem key={project.id} className="pl-4 basis-[85%]">
                  <ProjectCard project={project} index={index} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-center gap-4 mt-6">
              <CarouselPrevious className="static translate-y-0" />
              <CarouselNext className="static translate-y-0" />
            </div>
          </Carousel>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectsShowcase;
