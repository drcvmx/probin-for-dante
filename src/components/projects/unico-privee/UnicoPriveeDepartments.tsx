import { motion } from "framer-motion";
import { projects } from "@/data/projects";
import departamentoImg from "@/assets/projects/unico-privee-departamento.jpg";

const project = projects.find(p => p.id === "unico-privee")!;

const features = [
  "Departamentos desde 61 m²",
  "1 a 2 Recámaras",
  "1 a 2 Cajones de Estacionamiento",
  "2 Baños",
  "Sala",
  "Comedor",
  "Cocina Equipada",
  "Área de Lavado",
  "Amplias terrazas y balcones",
];

const UnicoPriveeDepartments = () => {
  return (
    <section id="departamentos" className="py-16 md:py-24 bg-white">
      <div className="container-custom px-6 md:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-1"
          >
            <h2 
              className="text-3xl md:text-4xl font-light italic mb-4"
              style={{ color: `hsl(${project.theme.primary})` }}
            >
              - Departamentos -
            </h2>
            <p 
              className="text-sm mb-8"
              style={{ color: `hsl(${project.theme.accent})` }}
            >
              Departamentos con las mejores características de la zona:
            </p>

            <ul className="space-y-3">
              {features.map((feature, index) => (
                <motion.li
                  key={feature}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center gap-3"
                >
                  <span 
                    className="w-2 h-2 rotate-45 flex-shrink-0"
                    style={{ backgroundColor: `hsl(${project.theme.accent})` }}
                  />
                  <span 
                    className="text-base"
                    style={{ color: `hsl(${project.theme.primary})` }}
                  >
                    {feature}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Right: Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-1 lg:order-2"
          >
            <div className="relative">
              <img
                src={departamentoImg}
                alt="Interior de departamento Único Privée"
                className="w-full h-auto rounded-lg shadow-xl"
              />
              <p 
                className="absolute bottom-4 right-4 text-xs italic opacity-70"
                style={{ color: `hsl(${project.theme.primary})` }}
              >
                *Imagen referencial
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default UnicoPriveeDepartments;
