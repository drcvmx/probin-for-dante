import { motion } from "framer-motion";
import { getProjectBySlug } from "@/data/projects";

const PirineosDescription = () => {
  const project = getProjectBySlug("pirineos");

  if (!project) return null;

  return (
    <section id="descripcion" className="py-20 bg-zinc-900">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-white mb-6"
          >
            {project.name}
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-white/70 mb-8"
          >
            {project.description}
          </motion.p>

          {project.descriptionExtended && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-white/60"
            >
              {project.descriptionExtended}
            </motion.p>
          )}
        </div>

        {/* Department Features */}
        {project.departmentFeatures && (
          <div className="mt-16">
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl font-bold text-lime-400 text-center mb-10"
            >
              14 Exclusivos Departamentos
            </motion.h3>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {project.departmentFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-zinc-800/50 border border-lime-500/20 rounded-lg p-4 text-center"
                >
                  <span className="text-white/80 text-sm">{feature}</span>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Size Range */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-4 bg-lime-500/10 border border-lime-500/30 rounded-full px-8 py-4">
            <span className="text-white/70">Desde</span>
            <span className="text-2xl font-bold text-lime-400">75 m²</span>
            <span className="text-white/70">hasta</span>
            <span className="text-2xl font-bold text-lime-400">91 m²</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PirineosDescription;
