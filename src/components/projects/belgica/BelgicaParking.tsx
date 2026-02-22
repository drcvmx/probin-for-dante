import { motion } from "framer-motion";
import { Car, Package } from "lucide-react";
import { projects } from "@/data/projects";
import parkingImage from "@/assets/projects/belgica-parking.jpg";

const belgicaProject = projects.find(p => p.id === "belgica")!;

const BelgicaParking = () => {
  return (
    <section id="estacionamiento" className="section-padding bg-gray-50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 
            className="text-3xl md:text-4xl font-light mb-4 tracking-wide"
            style={{ 
              fontFamily: "'Josefin Sans', sans-serif",
              color: `hsl(${belgicaProject.theme.primary})` 
            }}
          >
            Estacionamiento
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Amplio estacionamiento subterráneo con espacios designados y bodegas
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {/* Features */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div 
              className="p-6 rounded-lg"
              style={{ backgroundColor: `hsl(${belgicaProject.theme.primary} / 0.1)` }}
            >
              <div 
                className="w-12 h-12 rounded-full flex items-center justify-center mb-4"
                style={{ backgroundColor: `hsl(${belgicaProject.theme.primary})` }}
              >
                <Car className="w-6 h-6 text-white" />
              </div>
              <h3 
                className="text-xl font-medium mb-2"
                style={{ color: `hsl(${belgicaProject.theme.primary})` }}
              >
                Cajones de Estacionamiento
              </h3>
              <ul className="text-muted-foreground space-y-2">
                <li>• Cajones grandes y chicos disponibles</li>
                <li>• Cajón para discapacitados</li>
                <li>• Área privada asignada</li>
                <li>• Fácil acceso con elevador</li>
              </ul>
            </div>

            <div 
              className="p-6 rounded-lg"
              style={{ backgroundColor: `hsl(${belgicaProject.theme.primary} / 0.1)` }}
            >
              <div 
                className="w-12 h-12 rounded-full flex items-center justify-center mb-4"
                style={{ backgroundColor: `hsl(${belgicaProject.theme.primary})` }}
              >
                <Package className="w-6 h-6 text-white" />
              </div>
              <h3 
                className="text-xl font-medium mb-2"
                style={{ color: `hsl(${belgicaProject.theme.primary})` }}
              >
                Bodegas
              </h3>
              <ul className="text-muted-foreground space-y-2">
                <li>• Bodegas individuales disponibles</li>
                <li>• Diferentes tamaños (2-5 m²)</li>
                <li>• Cuarto de basura separado</li>
                <li>• Área de jardín interior</li>
              </ul>
            </div>
          </motion.div>

          {/* Floor Plan Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="relative rounded-lg overflow-hidden shadow-lg bg-white p-4">
              <img
                src={parkingImage}
                alt="Plano de Estacionamiento - Bélgica 1122"
                className="w-full h-auto object-contain"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BelgicaParking;
