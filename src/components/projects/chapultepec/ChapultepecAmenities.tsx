import { motion } from "framer-motion";
import { Users, Laptop, Baby, Puzzle, Dumbbell, Sofa, Flame, Tv, PartyPopper, Heart } from "lucide-react";
import { getProjectBySlug } from "@/data/projects";
import chapultepecAmenities from "@/assets/projects/chapultepec-amenities.jpg";
import chapultepecAmenitiesMap from "@/assets/projects/chapultepec-amenities-map.jpg";

const iconMap: Record<string, React.ElementType> = {
  "users": Users,
  "laptop": Laptop,
  "baby": Baby,
  "puzzle": Puzzle,
  "dumbbell": Dumbbell,
  "sofa": Sofa,
  "flame": Flame,
  "tv": Tv,
  "party-popper": PartyPopper,
  "heart-pulse": Heart,
};

const ChapultepecAmenities = () => {
  const project = getProjectBySlug("chapultepec");
  if (!project) return null;

  return (
    <section id="amenidades" className="py-20 bg-[hsl(220,35%,30%)]">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl text-white mb-4 font-light tracking-wide">
            AMENIDADES
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto">
            Dos roof gardens equipados con todo lo necesario para el esparcimiento, trabajo y convivencia familiar
          </p>
        </motion.div>

        {/* Amenities Image */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <img
            src={chapultepecAmenities}
            alt="PUNTO CHAPULTEPEC - Amenidades"
            className="w-full max-w-4xl mx-auto rounded-lg shadow-2xl"
          />
        </motion.div>

        {/* Amenities Map */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mb-16"
        >
          <img
            src={chapultepecAmenitiesMap}
            alt="PUNTO CHAPULTEPEC - Mapa de Amenidades"
            className="w-full max-w-4xl mx-auto rounded-lg shadow-2xl"
          />
        </motion.div>

        {/* Roof Gardens */}
        {project.roofGardens && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {project.roofGardens.map((roofGarden, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-8"
              >
                {/* Icon */}
                <div className="flex justify-center mb-6">
                  <div className="w-20 h-20 rounded-full border-2 border-white/40 flex items-center justify-center">
                    {index === 0 ? (
                      <Baby className="w-10 h-10 text-white" />
                    ) : (
                      <Users className="w-10 h-10 text-white" />
                    )}
                  </div>
                </div>

                <h3 className="text-white text-xl text-center mb-6 font-medium">
                  {roofGarden.title}
                </h3>

                <div className="grid grid-cols-2 gap-4">
                  {roofGarden.amenities.map((amenity, i) => {
                    const IconComponent = iconMap[amenity.icon] || Users;
                    return (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + i * 0.1 }}
                        className="flex items-center gap-3"
                      >
                        <div className="w-10 h-10 rounded-full bg-[hsl(220,35%,45%)] flex items-center justify-center">
                          <IconComponent className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-white/90 text-sm">{amenity.name}</span>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ChapultepecAmenities;
