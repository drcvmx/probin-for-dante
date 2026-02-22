import { motion } from "framer-motion";
import { useState } from "react";

// Import floor plan images
import nivelAzotea from "@/assets/projects/antillas-nivel-azotea.png";
import segundoNivel from "@/assets/projects/antillas-segundo-nivel.png";
import primerNivel from "@/assets/projects/antillas-primer-nivel.png";
import semisotano from "@/assets/projects/antillas-semisotano.png";

const PRIMARY_COLOR = "hsl(20, 80%, 50%)";

interface FloorPlan {
  name: string;
  image: string;
}

const floorPlans: FloorPlan[] = [
  { name: "Nivel Azotea", image: nivelAzotea },
  { name: "Segundo Nivel", image: segundoNivel },
  { name: "Primer Nivel", image: primerNivel },
  { name: "Semisótano", image: semisotano },
];

const AntillasFloorPlans = () => {
  const [activeFloor, setActiveFloor] = useState(0);

  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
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
              color: PRIMARY_COLOR 
            }}
          >
            PLANOS DEL EDIFICIO
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Conoce la distribución de cada nivel de Antillas 408
          </p>
        </motion.div>

        {/* Floor selector tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-2 mb-8"
        >
          {floorPlans.map((floor, index) => (
            <button
              key={index}
              onClick={() => setActiveFloor(index)}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                activeFloor === index
                  ? "text-white shadow-lg"
                  : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
              }`}
              style={{
                backgroundColor: activeFloor === index ? PRIMARY_COLOR : undefined,
                fontFamily: "'Josefin Sans', sans-serif",
              }}
            >
              {floor.name}
            </button>
          ))}
        </motion.div>

        {/* Floor plan display */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-2xl shadow-lg overflow-hidden p-4 md:p-8"
        >
          <div className="text-center mb-4">
            <h3 
              className="text-2xl font-light tracking-wide"
              style={{ 
                fontFamily: "'Josefin Sans', sans-serif",
                color: PRIMARY_COLOR 
              }}
            >
              {floorPlans[activeFloor].name}
            </h3>
          </div>
          <div className="overflow-auto">
            <img
              src={floorPlans[activeFloor].image}
              alt={`Antillas 408 - ${floorPlans[activeFloor].name}`}
              className="w-full h-auto max-h-[600px] object-contain mx-auto transition-opacity duration-300"
            />
          </div>
        </motion.div>

        {/* Disclaimer */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-xs text-gray-400 text-center mt-6"
        >
          Nota: Este plano es ilustrativo y sujeto a cambios sin previo aviso. Las medidas, áreas y acabados pueden variar.
        </motion.p>
      </div>
    </section>
  );
};

export default AntillasFloorPlans;
