import { motion } from "framer-motion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import { projects } from "@/data/projects";

// Import typology images
import tipo1 from "@/assets/projects/niua-tipo-1.jpg";
import tipo1_1 from "@/assets/projects/niua-tipo-1-1.jpg";
import tipo2 from "@/assets/projects/niua-tipo-2.jpg";
import tipo3 from "@/assets/projects/niua-tipo-3.jpg";
import tipo4 from "@/assets/projects/niua-tipo-4.jpg";
import tipo5 from "@/assets/projects/niua-tipo-5.jpg";
import tipo6 from "@/assets/projects/niua-tipo-6.jpg";
import tipo7 from "@/assets/projects/niua-tipo-7.jpg";

const niuaProject = projects.find(p => p.id === "niua")!;

interface Typology {
  name: string;
  image: string;
  interiorSize: string;
  exteriorSize?: string;
  level?: string;
}

const typologies: Typology[] = [
  { name: "TIPO 1", image: tipo1, interiorSize: "60m²", level: "Nivel +2 a N+5" },
  { name: "TIPO 1.1", image: tipo1_1, interiorSize: "57m²", exteriorSize: "14m²", level: "Nivel +1" },
  { name: "TIPO 2", image: tipo2, interiorSize: "63m²", exteriorSize: "8m²", level: "Nivel +1" },
  { name: "TIPO 3", image: tipo3, interiorSize: "63m²", level: "Nivel +1" },
  { name: "TIPO 4", image: tipo4, interiorSize: "63m²", exteriorSize: "25m²", level: "Nivel +1" },
  { name: "TIPO 5", image: tipo5, interiorSize: "60m²", exteriorSize: "16m²", level: "Nivel +2" },
  { name: "TIPO 6", image: tipo6, interiorSize: "65m²", level: "Nivel +3 - +6" },
  { name: "TIPO 7", image: tipo7, interiorSize: "72m²", exteriorSize: "42m²", level: "Nivel +6 - +7" },
];

const NiuaTypologies = () => {
  return (
    <section id="tipologias" className="section-padding bg-muted/30">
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
            Tipologías de Departamentos
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            81 departamentos distribuidos en dos torres de seis niveles con gran variedad de opciones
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
              {typologies.map((typology, index) => (
                <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                  <div className="bg-background rounded-2xl overflow-hidden shadow-card group">
                    {/* Header */}
                    <div 
                      className="px-5 py-3"
                      style={{ backgroundColor: `hsl(${niuaProject.theme.primary})` }}
                    >
                      <span className="text-white font-bold text-lg">{typology.name}</span>
                      {typology.level && (
                        <span className="block text-sm text-white/80">{typology.level}</span>
                      )}
                    </div>

                    {/* Image */}
                    <div className="aspect-[4/5] overflow-hidden">
                      <img
                        src={typology.image}
                        alt={`NIUA - ${typology.name}`}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    {/* Info */}
                    <div className="p-5 space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">Interiores</p>
                          <p 
                            className="text-2xl font-bold"
                            style={{ color: `hsl(${niuaProject.theme.accent})` }}
                          >
                            {typology.interiorSize}
                          </p>
                        </div>
                        {typology.exteriorSize && (
                          <div className="text-right">
                            <p className="text-sm text-muted-foreground">Exteriores</p>
                            <p 
                              className="text-2xl font-bold"
                              style={{ color: `hsl(${niuaProject.theme.primary})` }}
                            >
                              {typology.exteriorSize}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious 
              className="left-4 -translate-y-16"
              style={{ 
                borderColor: `hsl(${niuaProject.theme.primary})`,
                color: `hsl(${niuaProject.theme.primary})`
              }}
            />
            <CarouselNext 
              className="right-4 -translate-y-16"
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

export default NiuaTypologies;