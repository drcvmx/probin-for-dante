import { motion } from "framer-motion";
import { 
  BedDouble, 
  Bath, 
  ChefHat, 
  Shirt, 
  Sofa, 
  Sun, 
  Car, 
  Box, 
  ShieldCheck 
} from "lucide-react";

const amenities = [
  { icon: BedDouble, label: "2 y 3 Recámaras, la principal con baño" },
  { icon: Bath, label: "2 Baños Completos" },
  { icon: ChefHat, label: "Cocina Integral" },
  { icon: Shirt, label: "Clóset y/o Cuarto de Lavado" },
  { icon: Sofa, label: "Estancia / Comedor" },
  { icon: Sun, label: "Terraza o Roof*" },
  { icon: Car, label: "1 y 2 Cajones de Estacionamiento" },
  { icon: Box, label: "Elevador" },
  { icon: ShieldCheck, label: "Caseta de Vigilancia con 1/2 Baño" },
];

const AntillasAmenities = () => {
  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="flex items-end justify-center gap-2 mb-4">
            <span 
              className="text-7xl md:text-8xl font-light"
              style={{ color: "hsl(20, 80%, 50%)", fontFamily: "'Josefin Sans', sans-serif" }}
            >
              17
            </span>
            <span 
              className="text-2xl md:text-3xl font-light tracking-wider pb-3"
              style={{ fontFamily: "'Josefin Sans', sans-serif" }}
            >
              DEPTOS
            </span>
          </div>
          <p 
            className="text-lg"
            style={{ color: "hsl(20, 80%, 50%)" }}
          >
            De <span className="font-semibold">62</span> m² a <span className="font-semibold">150</span>m²
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {amenities.map((amenity, index) => (
            <motion.div
              key={amenity.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm"
            >
              <div 
                className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: "hsl(20, 80%, 50%)" }}
              >
                <amenity.icon className="w-5 h-5 text-white" />
              </div>
              <span className="text-gray-700">{amenity.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AntillasAmenities;
