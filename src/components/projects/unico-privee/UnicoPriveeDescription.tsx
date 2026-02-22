import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { projects } from "@/data/projects";

const project = projects.find(p => p.id === "unico-privee")!;

const UnicoPriveeDescription = () => {
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="container-custom px-6 md:px-8">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h2 
              className="text-4xl md:text-5xl font-light"
              style={{ color: `hsl(${project.theme.primary})` }}
            >
              Descripción <span className="italic">General</span>
            </h2>
            
            <p className="text-lg text-gray-600 leading-relaxed">
              {project.description}
            </p>
            
            <p className="text-gray-600 leading-relaxed">
              {project.descriptionExtended}
            </p>
          </motion.div>

          {/* Department Features */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="p-8 rounded-2xl"
            style={{ backgroundColor: `hsl(${project.theme.primary})` }}
          >
            <h3 
              className="text-2xl font-light mb-6"
              style={{ color: `hsl(${project.theme.accent})` }}
            >
              — Departamentos —
            </h3>
            <p 
              className="mb-6 opacity-80"
              style={{ color: `hsl(${project.theme.accent})` }}
            >
              Departamentos con las mejores características de la zona:
            </p>
            
            <div className="space-y-3">
              {project.departmentFeatures?.map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * index }}
                  className="flex items-center gap-3"
                  style={{ color: `hsl(${project.theme.accent})` }}
                >
                  <div 
                    className="w-5 h-5 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: `hsl(${project.theme.accent})` }}
                  >
                    <Check size={12} style={{ color: `hsl(${project.theme.primary})` }} />
                  </div>
                  <span>{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default UnicoPriveeDescription;
