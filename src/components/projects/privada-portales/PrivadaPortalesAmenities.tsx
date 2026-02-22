import { motion } from "framer-motion";
import { Users, Dumbbell, Sun, Coffee, Dog } from "lucide-react";
import privadaPortalesSalon2 from "@/assets/projects/privada-portales-salon2.png";
import privadaPortalesSala from "@/assets/projects/privada-portales-sala.png";
import privadaPortalesGym2 from "@/assets/projects/privada-portales-gym2.png";
import privadaPortalesRoof2 from "@/assets/projects/privada-portales-roof2.png";
import privadaPortalesCafeteria from "@/assets/projects/privada-portales-cafeteria.png";
import privadaPortalesPetgarden from "@/assets/projects/privada-portales-petgarden.png";

const amenityCards = [
  {
    icon: Users,
    title: "salón de usos múltiples",
    subtitle: "The Gathering Hub",
    description: "El lugar perfecto para convivir, crear y trabajar. Un espacio flexible pensado para reuniones con familia o amigos, business center, celebraciones y descanso.",
    images: [privadaPortalesSalon2, privadaPortalesSala],
  },
  {
    icon: Dumbbell,
    title: "gimnasio",
    subtitle: "Wellness Lounge",
    description: "Transforma tu rutina en una experiencia única. Desde entrenamiento funcional hasta cardio y fuerza, un espacio totalmente equipado para cada sesión.",
    images: [privadaPortalesGym2],
  },
  {
    icon: Sun,
    title: "roof garden",
    subtitle: "The Panorama",
    description: "Disfruta de momentos inolvidables con asadores para tus reuniones, juegos infantiles para los más pequeños y espacios de relajación al aire libre.",
    images: [privadaPortalesRoof2],
  },
  {
    icon: Coffee,
    title: "cafetería",
    subtitle: "Vista Lounge",
    description: "Tu pausa diaria merece un lugar especial. Terraza con vista panorámica, un espacio pensado para relajarte, compartir y reconectar contigo mismo.",
    images: [privadaPortalesCafeteria],
  },
  {
    icon: Dog,
    title: "pet garden",
    subtitle: "The Dog Park",
    description: "Un pequeño refugio para tus mascotas al aire libre que combina comodidad y funcionalidad para crear un entorno acogedor.",
    images: [privadaPortalesPetgarden],
  },
];

const PrivadaPortalesAmenities = () => {
  return (
    <section className="py-20 px-6" style={{ backgroundColor: "hsl(0, 0%, 8%)" }}>
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-sm tracking-[0.4em] text-white/70 mb-16 text-center"
        >
          A M E N I T I E S
        </motion.h2>

        <div className="space-y-24">
          {amenityCards.map((amenity, index) => (
            <motion.div
              key={amenity.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-10 items-center`}
            >
              <div className={`w-full ${amenity.images.length > 1 ? 'md:w-3/5' : 'md:w-1/2'}`}>
                {amenity.images.length > 1 ? (
                  <div className="grid grid-cols-2 gap-3">
                    {amenity.images.map((img, i) => (
                      <img
                        key={i}
                        src={img}
                        alt={`${amenity.title} ${i + 1}`}
                        className="w-full h-[220px] md:h-[300px] object-cover rounded-lg"
                      />
                    ))}
                  </div>
                ) : (
                  <img
                    src={amenity.images[0]}
                    alt={amenity.title}
                    className="w-full h-[300px] md:h-[400px] object-cover rounded-lg"
                  />
                )}
              </div>

              <div className="w-full md:w-1/2">
                <div className="flex items-center gap-3 mb-3">
                  <amenity.icon className="w-6 h-6 text-white/50" />
                  <h3 
                    className="text-white text-3xl md:text-4xl font-bold"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {amenity.title}
                  </h3>
                </div>
                <p 
                  className="text-white/50 italic text-lg mb-4"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {amenity.subtitle}
                </p>
                <div className="w-16 h-px bg-white/20 mb-4" />
                <p className="text-white/75 leading-relaxed">{amenity.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 text-right"
        >
          <p 
            className="text-white/40 text-xl tracking-[0.15em]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            PRIVADA PORTALES
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default PrivadaPortalesAmenities;
