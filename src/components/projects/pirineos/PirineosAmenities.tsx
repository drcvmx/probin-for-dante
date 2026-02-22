import { motion } from "framer-motion";
import { 
  BedDouble, Sofa, Bath, ChefHat, WashingMachine, Droplets, 
  Wind, Sun, Flame, Box, ShieldCheck, Trees, Sparkles, Car
} from "lucide-react";
import { getProjectBySlug } from "@/data/projects";

const iconMap: Record<string, React.ElementType> = {
  "bed-double": BedDouble,
  "sofa": Sofa,
  "bath": Bath,
  "chef-hat": ChefHat,
  "washing-machine": WashingMachine,
  "droplets": Droplets,
  "wind": Wind,
  "sun": Sun,
  "flame": Flame,
  "box": Box,
  "shield-check": ShieldCheck,
  "trees": Trees,
  "sparkles": Sparkles,
  "car": Car,
};

const PirineosAmenities = () => {
  const project = getProjectBySlug("pirineos");

  if (!project?.amenities) return null;

  return (
    <section id="amenidades" className="py-20 bg-zinc-900">
      <div className="container mx-auto px-4 md:px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-white text-center mb-4"
        >
          Características del <span className="text-lime-400">Desarrollo</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-white/60 text-center max-w-2xl mx-auto mb-12"
        >
          Cada detalle pensado para tu comodidad y la de tu familia
        </motion.p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {project.amenities.map((amenity, index) => {
            const IconComponent = iconMap[amenity.icon] || Sparkles;
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="group"
              >
                <div className="bg-black border border-lime-500/20 rounded-xl p-6 text-center hover:border-lime-500/50 hover:bg-lime-500/5 transition-all duration-300">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-lg bg-lime-500/10 flex items-center justify-center group-hover:bg-lime-500/20 transition-colors">
                    <IconComponent className="w-6 h-6 text-lime-400" />
                  </div>
                  <span className="text-white/80 text-sm font-medium">
                    {amenity.name}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PirineosAmenities;
