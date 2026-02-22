import { motion } from "framer-motion";
import { BedDouble, Bath, Maximize2 } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import tipo1 from "@/assets/projects/pirineos-tipo-1.jpg";
import tipo2 from "@/assets/projects/pirineos-tipo-2.jpg";
import tipo3 from "@/assets/projects/pirineos-tipo-3.jpg";
import tipo4 from "@/assets/projects/pirineos-tipo-4.jpg";

interface Typology {
  name: string;
  image: string;
  area: string;
  recamaras: number;
  banos: number;
  features: string[];
}

const typologies: Typology[] = [
  {
    name: "PLANTA TIPO 1",
    image: tipo1,
    area: "91 m²",
    recamaras: 2,
    banos: 2,
    features: ["Sala Comedor", "Cocina Equipada", "Balcón", "Área de Lavado"],
  },
  {
    name: "PLANTA TIPO 2",
    image: tipo2,
    area: "75 m²",
    recamaras: 2,
    banos: 2,
    features: ["Sala Comedor", "Cocina Integral", "Balcón", "Área de Lavado"],
  },
  {
    name: "PLANTA TIPO 3",
    image: tipo3,
    area: "85 m²",
    recamaras: 2,
    banos: 2,
    features: ["Sala Comedor", "Cocina Equipada", "Balcón Amplio", "Área de Lavado"],
  },
  {
    name: "PLANTA TIPO 4",
    image: tipo4,
    area: "88 m²",
    recamaras: 2,
    banos: 2,
    features: ["Sala Comedor", "Cocina Equipada", "Balcón", "Distribución Optimizada"],
  },
];

const PirineosTypologies = () => {
  return (
    <section id="tipologias" className="py-12 md:py-20 bg-zinc-900">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Plantas <span className="text-lime-400">Tipo</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Conoce las diferentes distribuciones disponibles en nuestro desarrollo
          </p>
        </motion.div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-6xl mx-auto"
        >
          <CarouselContent className="-ml-4">
            {typologies.map((typology, index) => (
              <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/2">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-black border border-lime-500/20 rounded-2xl overflow-hidden group hover:border-lime-500/50 transition-all duration-500"
                >
                  {/* Header */}
                  <div className="p-4 border-b border-lime-500/20 flex items-center justify-between">
                    <h3 className="text-xl font-bold text-white">
                      {typology.name.split(" ").slice(0, 2).join(" ")}{" "}
                      <span className="text-lime-400">
                        {typology.name.split(" ").slice(2).join(" ")}
                      </span>
                    </h3>
                    <div className="h-1 w-16 bg-gradient-to-r from-lime-500 to-lime-400 rounded-full" />
                  </div>

                  {/* Image */}
                  <div className="relative overflow-hidden">
                    <img
                      src={typology.image}
                      alt={typology.name}
                      className="w-full h-64 md:h-80 object-contain bg-zinc-950 group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>

                  {/* Details */}
                  <div className="p-6">
                    <div className="grid grid-cols-3 gap-4 mb-6">
                      <div className="text-center">
                        <Maximize2 className="w-5 h-5 text-lime-400 mx-auto mb-2" />
                        <p className="text-white font-bold">{typology.area}</p>
                        <p className="text-white/50 text-xs">Área Total</p>
                      </div>
                      <div className="text-center border-x border-lime-500/20">
                        <BedDouble className="w-5 h-5 text-lime-400 mx-auto mb-2" />
                        <p className="text-white font-bold">{typology.recamaras}</p>
                        <p className="text-white/50 text-xs">Recámaras</p>
                      </div>
                      <div className="text-center">
                        <Bath className="w-5 h-5 text-lime-400 mx-auto mb-2" />
                        <p className="text-white font-bold">{typology.banos}</p>
                        <p className="text-white/50 text-xs">Baños</p>
                      </div>
                    </div>

                    {/* Features */}
                    <div className="flex flex-wrap gap-2">
                      {typology.features.map((feature, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-lime-500/10 text-lime-400 text-xs rounded-full border border-lime-500/20"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex -left-12 bg-lime-500/10 border-lime-500/30 text-lime-400 hover:bg-lime-500/20 hover:text-lime-300" />
          <CarouselNext className="hidden md:flex -right-12 bg-lime-500/10 border-lime-500/30 text-lime-400 hover:bg-lime-500/20 hover:text-lime-300" />
        </Carousel>
      </div>
    </section>
  );
};

export default PirineosTypologies;
