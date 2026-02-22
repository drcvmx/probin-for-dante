import { motion } from "framer-motion";
import pirineosBuilding from "@/assets/projects/pirineos-building.jpg";
import pirineosLiving from "@/assets/projects/pirineos-living.jpg";
import pirineosKitchen from "@/assets/projects/pirineos-kitchen.jpg";
import pirineosBedroom from "@/assets/projects/pirineos-bedroom.jpg";
import pirineosBedroom2 from "@/assets/projects/pirineos-bedroom2.jpg";

const galleryImages = [
  { src: pirineosBuilding, title: "Fachada", span: "col-span-2 row-span-2" },
  { src: pirineosLiving, title: "Sala de Estar", span: "col-span-1" },
  { src: pirineosKitchen, title: "Cocina Equipada", span: "col-span-1" },
  { src: pirineosBedroom, title: "Recámara Principal", span: "col-span-1" },
  { src: pirineosBedroom2, title: "Segunda Recámara", span: "col-span-1" },
];

const PirineosGallery = () => {
  return (
    <section id="galeria" className="py-20 bg-black">
      <div className="container mx-auto px-4 md:px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-white text-center mb-12"
        >
          Galería del <span className="text-lime-400">Proyecto</span>
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`${image.span} relative group overflow-hidden rounded-xl`}
            >
              <img
                src={image.src}
                alt={image.title}
                className="w-full h-full object-cover min-h-[200px] transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-white font-medium">{image.title}</span>
              </div>
              <div className="absolute inset-0 border-2 border-lime-400/0 group-hover:border-lime-400/50 transition-colors duration-500 rounded-xl" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PirineosGallery;
