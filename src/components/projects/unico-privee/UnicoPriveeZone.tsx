import { motion } from "framer-motion";
import { MapPin, Building2, ShoppingBag, GraduationCap, Hospital, Car } from "lucide-react";
import { projects } from "@/data/projects";

const project = projects.find(p => p.id === "unico-privee")!;

const UnicoPriveeZone = () => {
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="container-custom px-6 md:px-8">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          {/* Map/Location Visual */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div 
              className="aspect-square rounded-2xl p-8 flex flex-col justify-center"
              style={{ backgroundColor: `hsl(${project.theme.primary})` }}
            >
              <h3 
                className="text-2xl font-light mb-8"
                style={{ color: `hsl(${project.theme.accent})` }}
              >
                — Zona —
              </h3>
              
              <div className="space-y-4">
                {project.nearbyPlaces?.slice(0, 6).map((place, index) => (
                  <motion.div
                    key={place}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * index }}
                    className="flex items-center gap-3"
                    style={{ color: `hsl(${project.theme.accent})` }}
                  >
                    <MapPin size={16} />
                    <span>{place}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Zone Description */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <h2 
              className="text-4xl md:text-5xl font-light"
              style={{ color: `hsl(${project.theme.primary})` }}
            >
              Ubicación <span className="italic">Privilegiada</span>
            </h2>
            
            <p className="text-lg text-gray-600 leading-relaxed">
              {project.zoneDescription}
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              {[
                { icon: Hospital, label: "Hospitales" },
                { icon: ShoppingBag, label: "Centros Comerciales" },
                { icon: GraduationCap, label: "Escuelas" },
                { icon: Car, label: "Vialidades Primarias" },
              ].map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * index }}
                  className="flex items-center gap-3 p-4 rounded-lg"
                  style={{ backgroundColor: `hsl(${project.theme.primary} / 0.05)` }}
                >
                  <item.icon 
                    size={24} 
                    style={{ color: `hsl(${project.theme.accent})` }}
                  />
                  <span 
                    className="text-sm font-medium"
                    style={{ color: `hsl(${project.theme.primary})` }}
                  >
                    {item.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default UnicoPriveeZone;
