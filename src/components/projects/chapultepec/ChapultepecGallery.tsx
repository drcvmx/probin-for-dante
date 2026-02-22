import { motion } from "framer-motion";
import chapultepecBuilding1 from "@/assets/projects/chapultepec-building-1.jpg";
import chapultepecBuilding2 from "@/assets/projects/chapultepec-building-2.jpg";

const ChapultepecGallery = () => {
  return (
    <section id="departamentos" className="relative">
      {/* Main large image */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="relative"
      >
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="absolute top-8 left-8 z-10"
        >
          <h3 className="text-white text-2xl md:text-3xl tracking-wider font-light drop-shadow-lg">
            DISEÑO MODERNO
          </h3>
          <p className="text-white/80 mt-2 drop-shadow-lg">Amplios balcones con vista panorámica</p>
        </motion.div>
        <img
          src={chapultepecBuilding1}
          alt="PUNTO CHAPULTEPEC - Fachada"
          className="w-full h-[60vh] md:h-[70vh] object-cover"
        />
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "linear-gradient(to right, hsl(220, 35%, 30%, 0.3) 0%, transparent 50%)"
          }}
        />
      </motion.div>

      {/* Second image */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative"
      >
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="absolute top-8 right-8 z-10 text-right"
        >
          <h3 className="text-white text-2xl md:text-3xl tracking-wider font-light drop-shadow-lg">
            TERRAZAS PRIVADAS
          </h3>
          <p className="text-white/80 mt-2 drop-shadow-lg">Espacios para disfrutar al aire libre</p>
        </motion.div>
        <img
          src={chapultepecBuilding2}
          alt="PUNTO CHAPULTEPEC - Vista lateral"
          className="w-full h-[50vh] md:h-[60vh] object-cover"
        />
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "linear-gradient(to left, hsl(220, 35%, 30%, 0.3) 0%, transparent 50%)"
          }}
        />
      </motion.div>
    </section>
  );
};

export default ChapultepecGallery;
