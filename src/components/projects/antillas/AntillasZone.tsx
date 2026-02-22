import { motion } from "framer-motion";
import { MapPin, Building2, GraduationCap, Stethoscope, Car, TreeDeciduous, Music } from "lucide-react";
import { getProjectBySlug } from "@/data/projects";

const AntillasZone = () => {
  const project = getProjectBySlug("antillas");
  if (!project) return null;

  const iconMap: Record<string, React.ReactNode> = {
    "Parque de los Venados": <TreeDeciduous className="w-5 h-5" />,
    "Salón Los Ángeles": <Music className="w-5 h-5" />,
    "Centros Comerciales": <Building2 className="w-5 h-5" />,
    "Escuelas": <GraduationCap className="w-5 h-5" />,
    "Hospitales": <Stethoscope className="w-5 h-5" />,
    "Vialidades Primarias": <Car className="w-5 h-5" />,
  };

  return (
    <section 
      className="py-20 px-6"
      style={{ backgroundColor: "hsl(20, 80%, 50%)" }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl text-white text-center mb-6 tracking-wider font-light"
          style={{ fontFamily: "'Josefin Sans', sans-serif" }}
        >
          ZONA PRIVILEGIADA
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-white/90 text-center max-w-3xl mx-auto mb-12 leading-relaxed"
        >
          {project.zoneDescription}
        </motion.p>

        {/* Nearby places */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4"
        >
          {project.nearbyPlaces?.map((place, index) => (
            <motion.div
              key={place}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * index }}
              className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-white"
            >
              {iconMap[place] || <MapPin className="w-5 h-5" />}
              <span className="font-light tracking-wide">{place}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AntillasZone;
