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
import tipoA1 from "@/assets/projects/belgica-tipo-a1.jpg";
import tipoB1 from "@/assets/projects/belgica-tipo-b1.jpg";
import tipoC1 from "@/assets/projects/belgica-tipo-c1.jpg";
import tipoE1 from "@/assets/projects/belgica-tipo-e1.jpg";
import tipoE from "@/assets/projects/belgica-tipo-e.jpg";
import tipoF2 from "@/assets/projects/belgica-tipo-f2.jpg";
import tipoA from "@/assets/projects/belgica-tipo-a.jpg";
import tipoB from "@/assets/projects/belgica-tipo-b.jpg";
import tipoC from "@/assets/projects/belgica-tipo-c.jpg";
import tipoC1New from "@/assets/projects/belgica-tipo-c1-new.jpg";

const belgicaProject = projects.find(p => p.id === "belgica")!;

interface Typology {
  name: string;
  code: string;
  image: string;
  area: string;
  features: string[];
}

const typologies: Typology[] = [
  { 
    name: "TIPO A", 
    code: "D-201",
    image: tipoA, 
    area: "76.98 m²",
    features: ["Recámara principal con vestidor", "Recámara 2", "2 baños", "Cocina", "Estancia", "Comedor", "Closet", "Área de lavado", "1 estacionamiento", "Balcón"]
  },
  { 
    name: "TIPO A1", 
    code: "D-101",
    image: tipoA1, 
    area: "69.16 m²",
    features: ["Recámara principal con vestidor", "Recámara 2", "2 baños", "Cocina", "Estancia", "Comedor", "Closet", "Área de lavado", "1 estacionamiento"]
  },
  { 
    name: "TIPO B", 
    code: "D-202",
    image: tipoB, 
    area: "72.01 m²",
    features: ["Recámara principal con vestidor", "Recámara 2", "2 baños", "Cocina", "Estancia", "Comedor", "Closet", "Área de lavado", "1 estacionamiento", "Balcón"]
  },
  { 
    name: "TIPO B1", 
    code: "D-102",
    image: tipoB1, 
    area: "89.89 m²",
    features: ["Recámara principal con vestidor", "Recámara 2", "2 baños", "Cocina", "Estancia", "Comedor", "Closet", "Área de lavado", "1 estacionamiento"]
  },
  { 
    name: "TIPO C", 
    code: "D-203",
    image: tipoC, 
    area: "81.24 m²",
    features: ["Recámara principal con vestidor", "Recámara 2", "2 baños", "Cocina", "Estancia", "Comedor", "Closet", "Área de lavado", "1 estacionamiento", "Balcón"]
  },
  { 
    name: "TIPO C1", 
    code: "D-104",
    image: tipoC1New, 
    area: "62.21 m²",
    features: ["Recámara principal con vestidor", "Recámara 2", "2 baños", "Cocina", "Estancia", "Comedor", "Closet", "Área de lavado", "1 estacionamiento"]
  },
  { 
    name: "TIPO C1", 
    code: "D-103",
    image: tipoC1, 
    area: "100.90 m²",
    features: ["Recámara principal con vestidor", "Recámara 2", "2 baños", "Cocina", "Estancia", "Comedor", "Closet", "Área de lavado", "1 estacionamiento"]
  },
  { 
    name: "TIPO E1", 
    code: "D-105",
    image: tipoE1, 
    area: "61.47 m²",
    features: ["Recámara principal con vestidor", "Recámara 2", "2 baños", "Cocina", "Estancia", "Comedor", "Closet", "Área de lavado", "1 estacionamiento"]
  },
  { 
    name: "TIPO E", 
    code: "D-205",
    image: tipoE, 
    area: "70.43 m²",
    features: ["Recámara principal con vestidor", "Recámara 2", "2 baños", "Cocina", "Estancia", "Comedor", "Closet", "Área de lavado", "1 estacionamiento"]
  },
  { 
    name: "TIPO F2", 
    code: "PH307",
    image: tipoF2, 
    area: "73.74 m²",
    features: ["Recámara principal con vestidor", "Recámara 2", "2 baños", "Cocina", "Estancia", "Comedor", "Closet", "Área de lavado", "1 estacionamiento"]
  },
];

const BelgicaTypologies = () => {
  return (
    <section id="tipologias" className="section-padding bg-white">
      <div className="container-custom">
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
              color: `hsl(${belgicaProject.theme.primary})` 
            }}
          >
            Tipologías de Departamentos
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Descubre los diferentes tipos de departamentos diseñados para tu estilo de vida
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
                      style={{ backgroundColor: `hsl(${belgicaProject.theme.primary})` }}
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
                    <div className="aspect-[4/5] overflow-hidden bg-gray-50">
                      <img
                        src={typology.image}
                        alt={`Bélgica 1122 - ${typology.name}`}
                        className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    {/* Info */}
                    <div className="p-5 space-y-3">
                      <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                        <span className="text-sm text-muted-foreground">Área total</span>
                        <span 
                          className="text-2xl font-bold"
                          style={{ color: `hsl(${belgicaProject.theme.primary})` }}
                        >
                          {typology.area}
                        </span>
                      </div>
                      <div className="pt-1">
                        <p className="text-sm font-medium text-gray-700 mb-2">Características:</p>
                        <ul className="text-xs text-muted-foreground space-y-1">
                          {typology.features.slice(0, 4).map((feature, idx) => (
                            <li key={idx} className="flex items-center gap-2">
                              <span 
                                className="w-1.5 h-1.5 rounded-full"
                                style={{ backgroundColor: `hsl(${belgicaProject.theme.primary})` }}
                              />
                              {feature}
                            </li>
                          ))}
                          {typology.features.length > 4 && (
                            <li className="text-muted-foreground/60">
                              +{typology.features.length - 4} más...
                            </li>
                          )}
                        </ul>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious 
              className="left-4 -translate-y-16"
              style={{ 
                borderColor: `hsl(${belgicaProject.theme.primary})`,
                color: `hsl(${belgicaProject.theme.primary})`
              }}
            />
            <CarouselNext 
              className="right-4 -translate-y-16"
              style={{ 
                borderColor: `hsl(${belgicaProject.theme.primary})`,
                color: `hsl(${belgicaProject.theme.primary})`
              }}
            />
          </Carousel>
        </motion.div>
      </div>
    </section>
  );
};

export default BelgicaTypologies;
