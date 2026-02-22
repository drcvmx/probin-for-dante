import { motion } from "framer-motion";
import { getProjectBySlug } from "@/data/projects";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

// Import typology images
import tipoA from "@/assets/projects/chapultepec-tipo-a.jpg";
import tipoB from "@/assets/projects/chapultepec-tipo-b.jpg";
import tipoC from "@/assets/projects/chapultepec-tipo-c.jpg";
import tipoD from "@/assets/projects/chapultepec-tipo-d.jpg";
import tipoE from "@/assets/projects/chapultepec-tipo-e.jpg";
import tipoF from "@/assets/projects/chapultepec-tipo-f.jpg";
import tipoG from "@/assets/projects/chapultepec-tipo-g.jpg";
import tipoH from "@/assets/projects/chapultepec-tipo-h.jpg";
import tipoI from "@/assets/projects/chapultepec-tipo-i.jpg";
import tipoJ from "@/assets/projects/chapultepec-tipo-j.jpg";
import tipoK from "@/assets/projects/chapultepec-tipo-k.jpg";
import tipo701E from "@/assets/projects/chapultepec-701e.jpg";
import tipo702E from "@/assets/projects/chapultepec-702e.jpg";

interface Typology {
  name: string;
  model: string;
  image: string;
  areaHabitable: string;
  balcon: string;
  terraza?: string;
  areaTotal: string;
  recamaras: number;
  banos: number;
  features: string[];
}

const typologies: Typology[] = [
  { 
    name: "TIPO A", 
    model: "Modelo A de 41 y 42m²",
    image: tipoA, 
    areaHabitable: "30 m²",
    balcon: "12 m²",
    areaTotal: "42 m²",
    recamaras: 1,
    banos: 1,
    features: ["Sala", "Comedor", "Cocina Integral"]
  },
  { 
    name: "TIPO B", 
    model: "Modelo B de 38 y 41m²",
    image: tipoB, 
    areaHabitable: "30 m²",
    balcon: "11 m²",
    areaTotal: "41 m²",
    recamaras: 1,
    banos: 1,
    features: ["Sala", "Comedor", "Cocina Integral"]
  },
  { 
    name: "TIPO C", 
    model: "Torre A",
    image: tipoC, 
    areaHabitable: "30 m²",
    balcon: "3 m²",
    areaTotal: "33 m²",
    recamaras: 1,
    banos: 1,
    features: ["Sala", "Comedor", "Cocina Integral"]
  },
  { 
    name: "TIPO D", 
    model: "Torre A",
    image: tipoD, 
    areaHabitable: "36 m²",
    balcon: "9 m²",
    areaTotal: "45 m²",
    recamaras: 1,
    banos: 1,
    features: ["Sala", "Comedor", "Cocina Integral"]
  },
  { 
    name: "TIPO E", 
    model: "Modelo E de 62, 67, 109 y 129m²",
    image: tipoE, 
    areaHabitable: "55 m²",
    balcon: "7 m²",
    areaTotal: "62 m²",
    recamaras: 2,
    banos: 2,
    features: ["Sala", "Comedor", "Cocina Integral"]
  },
  { 
    name: "TIPO F", 
    model: "",
    image: tipoF, 
    areaHabitable: "30 m²",
    balcon: "3 m²",
    areaTotal: "33 m²",
    recamaras: 1,
    banos: 1,
    features: ["Sala", "Comedor", "Cocina Integral"]
  },
  { 
    name: "TIPO G", 
    model: "Modelo G de 33 y 40m²",
    image: tipoG, 
    areaHabitable: "30 m²",
    balcon: "3 m²",
    areaTotal: "33 m²",
    recamaras: 1,
    banos: 1,
    features: ["Sala", "Comedor", "Cocina Integral"]
  },
  { 
    name: "TIPO H", 
    model: "",
    image: tipoH, 
    areaHabitable: "31 m²",
    balcon: "5 m²",
    areaTotal: "36 m²",
    recamaras: 1,
    banos: 1,
    features: ["Sala", "Comedor", "Cocina Integral"]
  },
  { 
    name: "TIPO I", 
    model: "",
    image: tipoI, 
    areaHabitable: "30 m²",
    balcon: "5 m²",
    areaTotal: "35 m²",
    recamaras: 1,
    banos: 1,
    features: ["Sala", "Comedor", "Cocina Integral"]
  },
  { 
    name: "TIPO J", 
    model: "",
    image: tipoJ, 
    areaHabitable: "33 m²",
    balcon: "8 m²",
    areaTotal: "41 m²",
    recamaras: 1,
    banos: 1,
    features: ["Sala", "Comedor", "Cocina Integral"]
  },
  { 
    name: "TIPO K", 
    model: "",
    image: tipoK, 
    areaHabitable: "35 m²",
    balcon: "9 m²",
    areaTotal: "44 m²",
    recamaras: 1,
    banos: 1,
    features: ["Sala", "Comedor", "Cocina Integral"]
  },
  { 
    name: "701E", 
    model: "",
    image: tipo701E, 
    areaHabitable: "60 m²",
    balcon: "7 m²",
    terraza: "56 m²",
    areaTotal: "123 m²",
    recamaras: 2,
    banos: 2,
    features: ["Sala", "Comedor", "Cocina Integral"]
  },
  { 
    name: "702E", 
    model: "",
    image: tipo702E, 
    areaHabitable: "60 m²",
    balcon: "7 m²",
    terraza: "54 m²",
    areaTotal: "121 m²",
    recamaras: 2,
    banos: 2,
    features: ["Sala", "Comedor", "Cocina Integral"]
  },
];

const chapultepecProject = getProjectBySlug("chapultepec");

const ChapultepecTypologies = () => {
  if (!chapultepecProject) return null;

  return (
    <section id="tipologias" className="py-12 md:py-20 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 
            className="text-3xl md:text-4xl font-light mb-4 tracking-wide"
            style={{ color: `hsl(${chapultepecProject.theme.primary})` }}
          >
            Tipologías de Departamentos
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Conoce nuestras diferentes opciones de departamentos en Torre A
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
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-xl overflow-hidden shadow-lg h-full"
                >
                  {/* Header */}
                  <div 
                    className="px-5 py-3 text-white font-light tracking-wider"
                    style={{ backgroundColor: `hsl(${chapultepecProject.theme.primary})` }}
                  >
                    <span className="text-lg font-medium">{typology.name} / Torre A</span>
                    {typology.model && (
                      <span className="block text-sm text-white/80">{typology.model}</span>
                    )}
                  </div>

                  {/* Image */}
                  <div className="aspect-[4/3] overflow-hidden bg-white">
                    <img 
                      src={typology.image} 
                      alt={`PUNTO CHAPULTEPEC - ${typology.name}`}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  {/* Info */}
                  <div className="p-6">
                    
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <p className="text-xs text-gray-500 mb-1">Área Habitable</p>
                        <p 
                          className="text-lg font-semibold"
                          style={{ color: `hsl(${chapultepecProject.theme.primary})` }}
                        >
                          {typology.areaHabitable}
                        </p>
                      </div>
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <p className="text-xs text-gray-500 mb-1">Área Total</p>
                        <p 
                          className="text-lg font-semibold"
                          style={{ color: `hsl(${chapultepecProject.theme.primary})` }}
                        >
                          {typology.areaTotal}
                        </p>
                      </div>
                    </div>

                    <div className="flex justify-center gap-6 text-sm text-gray-600">
                      <span>{typology.recamaras} Recámara{typology.recamaras > 1 ? 's' : ''}</span>
                      <span>•</span>
                      <span>{typology.banos} Baño{typology.banos > 1 ? 's' : ''}</span>
                      <span>•</span>
                      <span>Balcón {typology.balcon}</span>
                    </div>
                  </div>
                </motion.div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious 
            className="hidden md:flex -left-12 border-2"
            style={{ 
              borderColor: `hsl(${chapultepecProject.theme.primary})`,
              color: `hsl(${chapultepecProject.theme.primary})`
            }}
          />
          <CarouselNext 
            className="hidden md:flex -right-12 border-2"
            style={{ 
              borderColor: `hsl(${chapultepecProject.theme.primary})`,
              color: `hsl(${chapultepecProject.theme.primary})`
            }}
          />
        </Carousel>

        <p className="text-center text-xs text-gray-400 mt-8">
          *El metraje puede cambiar según el modelo / *Los metros cuadrados pueden variar / *Los renders, planos y precios pueden cambiar sin previo aviso.
        </p>
      </div>
    </section>
  );
};

export default ChapultepecTypologies;
