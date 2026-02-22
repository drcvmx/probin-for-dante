import { motion } from "framer-motion";
import { 
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { projects } from "@/data/projects";

const project = projects.find(p => p.id === "unico-privee")!;

const UnicoPriveeGallery = () => {
  if (!project.galleryImages || project.galleryImages.length === 0) return null;

  return (
    <section 
      className="py-16 md:py-20"
      style={{ backgroundColor: `hsl(${project.theme.primary} / 0.05)` }}
    >
      <div className="container-custom px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 
            className="text-3xl md:text-4xl font-light"
            style={{ color: `hsl(${project.theme.primary})` }}
          >
            Galería del <span className="italic">Proyecto</span>
          </h2>
        </motion.div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {project.galleryImages.map((image, index) => (
              <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative overflow-hidden rounded-xl aspect-[4/3]"
                >
                  <img
                    src={image}
                    alt={`${project.name} - Imagen ${index + 1}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </motion.div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious 
            className="left-4"
            style={{ 
              backgroundColor: `hsl(${project.theme.primary})`,
              color: `hsl(${project.theme.accent})`,
              borderColor: `hsl(${project.theme.primary})`
            }}
          />
          <CarouselNext 
            className="right-4"
            style={{ 
              backgroundColor: `hsl(${project.theme.primary})`,
              color: `hsl(${project.theme.accent})`,
              borderColor: `hsl(${project.theme.primary})`
            }}
          />
        </Carousel>
      </div>
    </section>
  );
};

export default UnicoPriveeGallery;
