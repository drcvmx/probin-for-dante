import { motion } from "framer-motion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";

// Import typology images
import tipo1pb from "@/assets/projects/antillas-tipo-1pb.png";
import tipo2pb from "@/assets/projects/antillas-tipo-2pb.png";
import tipo3 from "@/assets/projects/antillas-tipo-3.png";
import tipo4 from "@/assets/projects/antillas-tipo-4.png";
import tipo5 from "@/assets/projects/antillas-tipo-5.png";
import tipo6 from "@/assets/projects/antillas-tipo-6.png";
import tipo7 from "@/assets/projects/antillas-tipo-7.png";
import tipo8 from "@/assets/projects/antillas-tipo-8.png";
import tipo9 from "@/assets/projects/antillas-tipo-9.png";
import tipo10 from "@/assets/projects/antillas-tipo-10.png";
import tipo11 from "@/assets/projects/antillas-tipo-11.png";

const PRIMARY_COLOR = "hsl(20, 80%, 50%)";

interface Typology {
  name: string;
  code: string;
  image: string;
  features: string[];
}

const typologies: Typology[] = [
  { 
    name: "TIPO 1PB", 
    code: "D-001",
    image: tipo1pb, 
    features: ["Estancia", "Comedor", "Cocina", "Recámara Principal", "Baño Principal", "Recámara Secundaria", "Baño Completo", "Cuarto de Lavado", "Terraza"]
  },
  { 
    name: "TIPO 2PB", 
    code: "D-003",
    image: tipo2pb, 
    features: ["Estancia", "Comedor", "Cocina", "Recámara Principal", "Baño Principal", "Recámara Secundaria", "Baño Completo", "Cuarto de Lavado", "Terraza"]
  },
  { 
    name: "TIPO 3", 
    code: "D-004",
    image: tipo3, 
    features: ["Estancia", "Comedor", "Cocina", "Recámara Principal", "Baño Principal", "Recámara Secundaria", "Baño Completo", "Cuarto de Lavado", "Estudio", "Terraza"]
  },
  { 
    name: "TIPO 4", 
    code: "D-005 y 006",
    image: tipo4, 
    features: ["Estancia", "Comedor", "Cocina", "Recámara Principal", "Baño Principal", "Recámara Secundaria", "Baño Completo", "Cuarto de Lavado", "Terraza", "Estudio"]
  },
  { 
    name: "TIPO 5", 
    code: "D-101 y 102",
    image: tipo5, 
    features: ["Estancia", "Comedor", "Cocina", "Recámara Principal", "Baño Principal", "Recámara Secundaria", "Baño Completo", "Cuarto de Lavado", "Balcón"]
  },
  { 
    name: "TIPO 6", 
    code: "D-103 y 104",
    image: tipo6, 
    features: ["Estancia", "Comedor", "Cocina", "Recámara Principal", "Baño Principal", "Recámara Secundaria", "Baño Completo", "Cuarto de Lavado"]
  },
  { 
    name: "TIPO 7", 
    code: "D-105 y 106",
    image: tipo7, 
    features: ["Estancia", "Comedor", "Cocina", "Recámara Principal", "Baño Principal", "Recámara Secundaria", "Baño Completo", "Cuarto de Lavado", "Estudio"]
  },
  { 
    name: "TIPO 8", 
    code: "PH-2",
    image: tipo8, 
    features: ["Estancia", "Comedor", "Cocina", "Recámara Principal", "Baño Principal", "Recámara Secundaria", "Baño Completo", "Cuarto de Lavado", "Roof Área de Uso Exclusivo", "Escalera", "Área de Lavado"]
  },
  { 
    name: "TIPO 9", 
    code: "PH-3 y PH-4",
    image: tipo9, 
    features: ["Estancia", "Comedor", "Cocina", "Recámara Principal", "Baño Principal", "Recámara Secundaria", "Baño Completo", "Cuarto de Lavado", "Roof Área de Uso Exclusivo", "Escalera", "Área de Lavado"]
  },
  { 
    name: "TIPO 10", 
    code: "PH-5 y PH-6",
    image: tipo10, 
    features: ["Estancia", "Comedor", "Cocina", "Recámara Principal", "Baño Principal", "Recámara Secundaria", "Baño Completo", "Cuarto de Lavado", "Roof Área de Uso Exclusivo", "Escalera", "Área de Lavado"]
  },
  { 
    name: "TIPO 11", 
    code: "PH-1",
    image: tipo11, 
    features: ["Estancia", "Comedor", "Cocina", "Recámara Principal", "Baño Principal", "Recámara Secundaria", "Baño Completo", "Cuarto de Lavado", "Roof Área de Uso Exclusivo", "Escalera", "Área de Lavado"]
  },
];

const AntillasTypologies = () => {
  return (
    <section id="tipologias" className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 
            className="text-3xl md:text-4xl font-light mb-4 tracking-wide"
            style={{ 
              fontFamily: "'Josefin Sans', sans-serif",
              color: PRIMARY_COLOR 
            }}
          >
            TIPOLOGÍAS
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            17 departamentos exclusivos de 62 m² a 150 m², con 2 y 3 recámaras.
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
                  <div className="bg-background rounded-lg overflow-hidden shadow-lg group border border-gray-100">
                    {/* Header */}
                    <div 
                      className="px-5 py-3"
                      style={{ backgroundColor: PRIMARY_COLOR }}
                    >
                      <span 
                        className="text-white font-light text-xl tracking-wider block"
                        style={{ fontFamily: "'Josefin Sans', sans-serif" }}
                      >
                        {typology.name}
                      </span>
                      <span className="text-white/80 text-sm block">{typology.code}</span>
                    </div>

                    {/* Image */}
                    <div className="aspect-[4/3] overflow-hidden bg-gray-50">
                      <img
                        src={typology.image}
                        alt={`Antillas 408 - ${typology.name}`}
                        className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    {/* Info */}
                    <div className="p-5">
                      <p className="text-sm font-medium text-gray-700 mb-2">Características:</p>
                      <ul className="text-xs text-gray-500 space-y-1">
                        {typology.features.slice(0, 5).map((feature, idx) => (
                          <li key={idx} className="flex items-center gap-2">
                            <span 
                              className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                              style={{ backgroundColor: PRIMARY_COLOR }}
                            />
                            {feature}
                          </li>
                        ))}
                        {typology.features.length > 5 && (
                          <li className="text-gray-400">
                            +{typology.features.length - 5} más...
                          </li>
                        )}
                      </ul>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious 
              className="left-4 -translate-y-16"
              style={{ 
                borderColor: PRIMARY_COLOR,
                color: PRIMARY_COLOR
              }}
            />
            <CarouselNext 
              className="right-4 -translate-y-16"
              style={{ 
                borderColor: PRIMARY_COLOR,
                color: PRIMARY_COLOR
              }}
            />
          </Carousel>
        </motion.div>
      </div>
    </section>
  );
};

export default AntillasTypologies;
