import { motion } from "framer-motion";
import { getProjectBySlug } from "@/data/projects";

const ChapultepecDescription = () => {
  const project = getProjectBySlug("chapultepec");
  if (!project) return null;

  return (
    <section className="py-20 px-6 bg-white">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 
            className="text-3xl md:text-4xl mb-6 font-light tracking-wide"
            style={{ color: "hsl(220, 35%, 30%)" }}
          >
            {project.name}
          </h2>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            {project.description}
          </p>
          {project.descriptionExtended && (
            <p className="text-gray-500 leading-relaxed">
              {project.descriptionExtended}
            </p>
          )}
        </motion.div>

        {/* Department Features */}
        {project.departmentFeatures && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-16"
          >
            <h3 
              className="text-2xl mb-8 text-center font-light"
              style={{ color: "hsl(220, 35%, 30%)" }}
            >
              Características
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {project.departmentFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg"
                >
                  <div 
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: "hsl(220, 35%, 35%)" }}
                  />
                  <span className="text-gray-700">{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default ChapultepecDescription;
