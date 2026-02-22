import { motion } from "framer-motion";
import belgicaBuilding from "@/assets/projects/belgica-building.jpg";
import belgicaInterior from "@/assets/projects/belgica-interior.jpg";
import belgicaGarden from "@/assets/projects/belgica-garden.jpg";

const galleryImages = [
  { src: belgicaBuilding, alt: "Bélgica 1122 - Fachada", title: "EXCELENTE CALIDAD DE VIDA" },
  { src: belgicaInterior, alt: "Bélgica 1122 - Interior", title: "TIEMPO EN FAMILIA" },
  { src: belgicaGarden, alt: "Bélgica 1122 - Jardín", title: "ÁREAS VERDES" },
];

const BelgicaGallery = () => {
  return (
    <section className="relative">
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
          <h3 
            className="text-white text-2xl md:text-3xl tracking-wider font-light drop-shadow-lg"
            style={{ fontFamily: "'Josefin Sans', sans-serif" }}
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
            background: "linear-gradient(to right, hsl(25, 85%, 52%, 0.15) 0%, transparent 50%)"
          }}
        />
      </motion.div>

      {/* Two smaller images */}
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
                style={{ fontFamily: "'Josefin Sans', sans-serif" }}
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
                background: "linear-gradient(to bottom, hsl(25, 85%, 52%, 0.1) 0%, transparent 40%)"
              }}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default BelgicaGallery;
