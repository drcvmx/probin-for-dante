import { motion } from "framer-motion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import { projects } from "@/data/projects";

const niuaProject = projects.find(p => p.id === "niua")!;

const NiuaGalleryCarousel = () => {
  const images = niuaProject.galleryImages || [];

  if (images.length === 0) return null;

  return (
    <section id="galeria" className="section-padding bg-muted/30">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{ color: `hsl(${niuaProject.theme.primary})` }}
          >
            Conoce NIUA
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Espacios diseñados para conectar con la naturaleza y el estilo de vida moderno
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {images.map((image, index) => (
                <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/2">
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-card group">
                    <img
                      src={image}
                      alt={`NIUA - Vista ${index + 1}`}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div 
                      className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity duration-300"
                      style={{ backgroundColor: `hsl(${niuaProject.theme.primary})` }}
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious 
              className="left-4"
              style={{ 
                borderColor: `hsl(${niuaProject.theme.primary})`,
                color: `hsl(${niuaProject.theme.primary})`
              }}
            />
            <CarouselNext 
              className="right-4"
              style={{ 
                borderColor: `hsl(${niuaProject.theme.primary})`,
                color: `hsl(${niuaProject.theme.primary})`
              }}
            />
          </Carousel>
        </motion.div>
      </div>
    </section>
  );
};

export default NiuaGalleryCarousel;