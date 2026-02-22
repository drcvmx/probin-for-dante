import { motion } from "framer-motion";
import { MapPin, Building2, Car } from "lucide-react";
import { getProjectBySlug } from "@/data/projects";
import privadaPortalesUbicacion from "@/assets/projects/privada-portales-ubicacion.png";

const PrivadaPortalesZone = () => {
  const project = getProjectBySlug("privada-portales");
  if (!project) return null;

  return (
    <section className="py-20 px-6" style={{ backgroundColor: "hsl(30, 15%, 18%)" }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Map/Location Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <img
              src={privadaPortalesUbicacion}
              alt="Ubicación Privada Portales"
              className="w-full rounded-lg"
            />
          </motion.div>

          {/* Location Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-white"
          >
            <h3 
              className="text-sm tracking-[0.3em] text-white/60 mb-4"
            >
              U B I C A C I Ó N
            </h3>
            <div className="space-y-1 mb-8 text-white/80">
              <p className="font-semibold text-white">Eje Central Lázaro Cárdenas 921</p>
              <p>Colonia Portales Sur</p>
              <p>C.P. 03300</p>
              <p>Benito Juárez</p>
              <p>Ciudad de México</p>
            </div>

            <h3 
              className="text-2xl md:text-3xl mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              .... en el Corazón de la Ciudad
            </h3>

            <p className="text-white/80 leading-relaxed mb-6">
              {project.zoneDescription}
            </p>

            <p 
              className="text-white/60 italic"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Una ubicación que combina comodidad, estilo de vida y practicidad.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PrivadaPortalesZone;
