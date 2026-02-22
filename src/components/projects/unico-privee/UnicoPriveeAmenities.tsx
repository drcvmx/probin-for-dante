import { motion } from "framer-motion";
import { 
  Dumbbell, Sun, PartyPopper, Briefcase, Scissors, 
  Package, Waves, Bike, Baby, type LucideIcon 
} from "lucide-react";
import { projects } from "@/data/projects";
import gimnasioImg from "@/assets/projects/unico-privee-gimnasio.jpg";
import albercaImg from "@/assets/projects/unico-privee-alberca.jpg";
import businessImg from "@/assets/projects/unico-privee-business.jpg";

const project = projects.find(p => p.id === "unico-privee")!;

const iconMap: Record<string, LucideIcon> = {
  "dumbbell": Dumbbell,
  "sun": Sun,
  "party-popper": PartyPopper,
  "briefcase": Briefcase,
  "scissors": Scissors,
  "package": Package,
  "waves": Waves,
  "bike": Bike,
  "baby": Baby,
};

const amenityImages = [
  { name: "Gimnasio", image: gimnasioImg },
  { name: "Alberca", image: albercaImg },
  { name: "Business Center", image: businessImg },
];

const UnicoPriveeAmenities = () => {
  if (!project.amenities) return null;

  return (
    <section 
      id="amenidades"
      className="py-16 md:py-20"
      style={{ backgroundColor: `hsl(${project.theme.primary})` }}
    >
      <div className="container-custom px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 
            className="text-3xl md:text-4xl font-light mb-4"
            style={{ color: `hsl(${project.theme.accent})` }}
          >
            Amenidades
          </h2>
          <p 
            className="max-w-2xl mx-auto opacity-80"
            style={{ color: `hsl(${project.theme.accent})` }}
          >
            Nuestro desarrollo te permite disfrutar de experiencias ÚNICAS en medio de la vida cotidiana gracias a la selección de amenidades creadas exclusivamente para ti.
          </p>
        </motion.div>

        {/* Featured Amenity Images */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {amenityImages.map((amenity, index) => (
            <motion.div
              key={amenity.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative rounded-xl overflow-hidden aspect-[16/10] group"
            >
              <img
                src={amenity.image}
                alt={amenity.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              {/* Label */}
              <div className="absolute top-4 left-4">
                <span 
                  className="text-xl md:text-2xl font-light italic text-white drop-shadow-lg"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {amenity.name}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Amenities Icons Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {project.amenities.map((amenity, index) => {
            const IconComponent = iconMap[amenity.icon] || Dumbbell;
            
            return (
              <motion.div
                key={amenity.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="p-6 rounded-xl text-center hover:scale-105 transition-transform"
                style={{ backgroundColor: `hsl(${project.theme.accent} / 0.1)` }}
              >
                <div 
                  className="w-14 h-14 mx-auto mb-4 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: `hsl(${project.theme.accent})` }}
                >
                  <IconComponent 
                    size={28} 
                    style={{ color: `hsl(${project.theme.primary})` }}
                  />
                </div>
                <p 
                  className="font-medium text-sm"
                  style={{ color: `hsl(${project.theme.accent})` }}
                >
                  {amenity.name}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default UnicoPriveeAmenities;
