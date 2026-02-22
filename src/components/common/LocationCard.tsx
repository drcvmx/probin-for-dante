import { motion } from "framer-motion";

interface LocationCardProps {
  name: string;
  propertyCount: number;
  image: string;
}

const LocationCard = ({ name, propertyCount, image }: LocationCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group relative overflow-hidden rounded-xl cursor-pointer aspect-[3/2]"
    >
      {/* Background Image */}
      <img
        src={image}
        alt={name}
        className="absolute inset-0 w-full h-full object-cover image-zoom group-hover:scale-110"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/90 via-navy-dark/40 to-transparent" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-6 text-primary-foreground">
        <h3 className="text-xl md:text-2xl font-bold mb-1">{name}</h3>
        <p className="text-sm text-primary-foreground/80 group-hover:text-primary transition-colors">
          Ver {propertyCount} propiedades
        </p>
      </div>
    </motion.div>
  );
};

export default LocationCard;
