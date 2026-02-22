import { motion } from "framer-motion";
import estacionamientos from "@/assets/projects/privada-portales-estacionamientos.png";
import bodegas from "@/assets/projects/privada-portales-bodegas.png";

const PrivadaPortalesParking = () => {
  return (
    <section className="py-20 px-6" style={{ backgroundColor: "hsl(0, 0%, 10%)" }}>
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Estacionamientos */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2
            className="text-3xl md:text-4xl text-white font-bold mb-2"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            estacionamientos
          </h2>
          <p className="text-white/50 text-sm tracking-wider mb-8">
            CAJONES DE ESTACIONAMIENTO ADICIONALES Y BODEGAS DISPONIBLES A LA VENTA
          </p>
          <img
            src={estacionamientos}
            alt="Estacionamientos - Sótano 1 y Sótano 2"
            className="w-full rounded-lg"
          />
        </motion.div>

        {/* Bodegas */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2
            className="text-3xl md:text-4xl text-white font-bold mb-8"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            bodegas
          </h2>
          <img
            src={bodegas}
            alt="Bodegas - Sótano 2"
            className="w-full rounded-lg"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default PrivadaPortalesParking;
