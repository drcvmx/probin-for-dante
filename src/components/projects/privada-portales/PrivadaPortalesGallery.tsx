import { motion } from "framer-motion";
import privadaPortalesBuilding from "@/assets/projects/privada-portales-building.png";
import privadaPortalesSalon from "@/assets/projects/privada-portales-salon.png";
import privadaPortalesGym from "@/assets/projects/privada-portales-gym.png";

const galleryImages = [
  { src: privadaPortalesBuilding, alt: "Privada Portales - Fachada", title: "ELEGANCIA EN CADA DETALLE" },
  { src: privadaPortalesSalon, alt: "Privada Portales - Salón", title: "SALÓN DE USOS MÚLTIPLES" },
  { src: privadaPortalesGym, alt: "Privada Portales - Gimnasio", title: "WELLNESS LOUNGE" },
];

const PrivadaPortalesGallery = () => {
  return (
    <section className="relative">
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
          <h3 
            className="text-white text-2xl md:text-3xl tracking-wider font-light drop-shadow-lg"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {galleryImages[0].title}
          </h3>
        </motion.div>
        <img
          src={galleryImages[0].src}
          alt={galleryImages[0].alt}
          className="w-full h-[60vh] md:h-[70vh] object-cover"
        />
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "linear-gradient(to right, hsl(30, 25%, 25%, 0.3) 0%, transparent 50%)"
          }}
        />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2">
        {galleryImages.slice(1).map((image, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
            className="relative"
          >
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + index * 0.2 }}
              className="absolute top-6 left-6 z-10"
            >
              <h3 
                className="text-white text-xl md:text-2xl tracking-wider font-light drop-shadow-lg"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {image.title}
              </h3>
            </motion.div>
            <img
              src={image.src}
              alt={image.alt}
              className="w-full h-[40vh] md:h-[50vh] object-cover"
            />
            <div 
              className="absolute inset-0 pointer-events-none"
              style={{
                background: "linear-gradient(to bottom, hsl(30, 25%, 25%, 0.2) 0%, transparent 40%)"
              }}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default PrivadaPortalesGallery;
