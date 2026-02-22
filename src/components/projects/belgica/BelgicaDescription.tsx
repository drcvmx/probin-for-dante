import { motion } from "framer-motion";
import { getProjectBySlug } from "@/data/projects";

const BelgicaDescription = () => {
  const project = getProjectBySlug("belgica");
  if (!project) return null;

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        {/* Title with highlighted word */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl text-center mb-12 tracking-wide"
          style={{ fontFamily: "'Josefin Sans', sans-serif" }}
        >
          <span className="text-gray-800 font-light">UN </span>
          <span 
            className="font-medium"
            style={{ color: "hsl(25, 85%, 52%)" }}
          >
            GRAN HOGAR
          </span>
          <span className="text-gray-800 font-light"> EN LA CIUDAD</span>
        </motion.h2>

        {/* Bélgica 1122 subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <h3 
            className="text-lg font-medium mb-2"
            style={{ color: "hsl(25, 85%, 52%)", fontFamily: "'Josefin Sans', sans-serif" }}
          >
            Bélgica 1122
          </h3>
          <p className="text-gray-600 leading-relaxed">
            {project.description}
          </p>
        </motion.div>

        {/* Extended description paragraphs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="space-y-6 text-gray-600 leading-relaxed"
        >
          {project.descriptionExtended?.split('\n\n').map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </motion.div>

        {/* Closing statement */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-8 text-gray-700 font-medium italic"
        >
          Este desarrollo sin duda es la mejor opción para ti y tu familia.
        </motion.p>
      </div>
    </section>
  );
};

export default BelgicaDescription;
