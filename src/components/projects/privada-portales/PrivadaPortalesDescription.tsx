import { motion } from "framer-motion";
import { getProjectBySlug } from "@/data/projects";

const PrivadaPortalesDescription = () => {
  const project = getProjectBySlug("privada-portales");
  if (!project) return null;

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl text-center mb-4 tracking-wide"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          <span className="text-gray-800 font-light italic">elegancia </span>
          <span className="text-gray-500 font-light text-2xl md:text-3xl tracking-[0.2em]">EN CADA DETALLE</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-center mb-10"
        >
          <p className="text-gray-500 italic mb-4">
            Donde la <strong>sofisticación</strong> y la <strong className="italic">tecnología</strong> se fusionan:
          </p>
          <h3 
            className="text-2xl md:text-3xl tracking-[0.15em] mb-4"
            style={{ fontFamily: "'Playfair Display', serif", color: "hsl(30, 25%, 30%)" }}
          >
            PRIVADA PORTALES
          </h3>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-center max-w-2xl mx-auto mb-8"
        >
          <p className="text-gray-600 leading-relaxed">
            {project.description}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center text-sm text-gray-500"
        >
          <p>Un desarrollo de</p>
          <p className="font-semibold text-gray-700">Grupo ESSE Inmobiliario</p>
          <p className="text-xs tracking-wider mt-1">CALIDAD | TRAYECTORIA | COMPROMISO</p>
        </motion.div>
      </div>
    </section>
  );
};

export default PrivadaPortalesDescription;
