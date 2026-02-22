import { motion } from "framer-motion";
import { BedDouble, Bath, Maximize2 } from "lucide-react";
import emperadoresPlanta from "@/assets/projects/emperadores-planta.jpg";

const EmperadoresTypology = () => {
  return (
    <section id="tipologia" className="py-20 bg-zinc-900">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Planta <span className="text-lime-400">Tipo</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Conoce la distribución de nuestros departamentos
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-black border border-lime-500/20 rounded-2xl overflow-hidden">
            {/* Header */}
            <div className="p-6 border-b border-lime-500/20 flex items-center justify-between">
              <h3 className="text-2xl font-bold text-white">
                PLANTA <span className="text-lime-400">TIPO</span>
              </h3>
              <div className="h-1 w-20 bg-gradient-to-r from-lime-500 to-lime-400 rounded-full" />
            </div>

            {/* Image */}
            <div className="relative overflow-hidden bg-zinc-950 p-4">
              <img
                src={emperadoresPlanta}
                alt="Planta Tipo"
                className="w-full h-auto object-contain"
              />
            </div>

            {/* Details */}
            <div className="p-6 border-t border-lime-500/20">
              <div className="grid grid-cols-3 gap-6 mb-6">
                <div className="text-center">
                  <Maximize2 className="w-6 h-6 text-lime-400 mx-auto mb-2" />
                  <p className="text-xl font-bold text-white">75-90 m²</p>
                  <p className="text-white/50 text-sm">Área Total</p>
                </div>
                <div className="text-center border-x border-lime-500/20">
                  <BedDouble className="w-6 h-6 text-lime-400 mx-auto mb-2" />
                  <p className="text-xl font-bold text-white">2</p>
                  <p className="text-white/50 text-sm">Recámaras</p>
                </div>
                <div className="text-center">
                  <Bath className="w-6 h-6 text-lime-400 mx-auto mb-2" />
                  <p className="text-xl font-bold text-white">2</p>
                  <p className="text-white/50 text-sm">Baños</p>
                </div>
              </div>

              {/* Features */}
              <div className="flex flex-wrap gap-2 justify-center">
                {["Sala Comedor", "Cocina Equipada", "Área de Lavado", "Roof Garden Privado"].map((feature, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 bg-lime-500/10 text-lime-400 text-sm rounded-full border border-lime-500/20"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default EmperadoresTypology;
