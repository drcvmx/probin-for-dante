import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, MapPin } from "lucide-react";
import { projects } from "@/data/projects";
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
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1, duration: 0.5 }}
    className="h-full"
  >
    <Link
      to={`/proyecto/${project.slug}`}
      className="group block relative overflow-hidden rounded-xl bg-card shadow-card card-hover h-full flex flex-col"
    >
      {/* Image Container - Fixed height */}
      <div className="relative h-64 overflow-hidden flex-shrink-0">
        <img
          src={project.buildingImage || project.heroImage}
          alt={project.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* Subtle gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

        {/* Status Badge */}
        <Badge
          className="absolute top-4 left-4 text-xs font-medium"
          style={{
            backgroundColor: `hsl(${project.theme.primary})`,
            color: `hsl(${project.theme.primaryForeground})`,
          }}
        >
          {project.status}
        </Badge>
      </div>

      {/* Content - Flex grow to fill remaining space */}
      <div className="p-6 space-y-3 flex-grow flex flex-col">
        <h3 className="font-display font-bold text-xl text-foreground leading-tight group-hover:text-primary transition-colors">
          {project.name}
        </h3>

        <p className="text-sm text-muted-foreground italic line-clamp-2 flex-grow">
          {project.tagline}
        </p>

        <div className="flex items-center gap-2 text-muted-foreground text-sm">
          <MapPin size={14} />
          {project.location}
        </div>

        {project.priceFrom && (
          <p 
            className="font-bold text-lg"
            style={{ color: `hsl(${project.theme.primary})` }}
          >
            Desde {project.priceFrom}
          </p>
        )}

        <div 
          className="inline-flex items-center gap-2 text-sm font-medium group-hover:gap-3 transition-all duration-300 mt-auto pt-2"
          style={{ color: `hsl(${project.theme.primary})` }}
        >
          <span>Ver detalles</span>
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  </motion.div>
);

const PropertiesSection = () => {
  const isMobile = useIsMobile();
  const featuredProjects = projects.slice(0, 3);

  return (
    <section id="properties" className="section-padding bg-secondary">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="title-section text-foreground mb-4">
            OPORTUNIDADES INIGUALABLES
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Las mejores propiedades en la CDMX
          </p>
        </motion.div>

        {isMobile ? (
          <Carousel className="w-full">
            <CarouselContent className="-ml-4">
              {featuredProjects.map((project, index) => (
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
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        )}

      </div>
    </section>
  );
};

export default PropertiesSection;
