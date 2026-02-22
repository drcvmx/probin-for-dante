import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface PropertyCardProps {
  image: string;
  title?: string;
  badges?: string[];
  presaleBadge?: string;
  price?: string;
  features?: string[];
  size?: string;
  address?: string;
  overlayText?: string;
  variant?: "default" | "info" | "overlay";
}

const PropertyCard = ({
  image,
  title,
  badges = [],
  presaleBadge,
  price,
  features = [],
  size,
  address,
  overlayText,
  variant = "default",
}: PropertyCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group relative overflow-hidden rounded-xl bg-card shadow-card card-hover"
    >
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden">
        <img
          src={image}
          alt={title || "Property"}
          className="w-full h-full object-cover image-zoom group-hover:scale-110"
        />

        {/* Overlay for variant="overlay" */}
        {variant === "overlay" && overlayText && (
          <div className="absolute inset-0 bg-navy-dark/70 flex items-center justify-center p-6">
            <p className="text-primary-foreground text-xl md:text-2xl font-semibold text-center leading-relaxed">
              {overlayText}
            </p>
          </div>
        )}

        {/* Badges */}
        {badges.length > 0 && (
          <div className="absolute top-4 left-4 right-4 flex flex-wrap gap-2">
            {badges.map((badge, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {badge}
              </Badge>
            ))}
          </div>
        )}

        {/* Presale Badge */}
        {presaleBadge && (
          <Badge
            variant="accent"
            className="absolute bottom-4 left-4 text-sm font-bold"
          >
            {presaleBadge}
          </Badge>
        )}
      </div>

      {/* Content */}
      {variant !== "overlay" && (
        <div className="p-6 space-y-4">
          {title && (
            <h3 className="font-semibold text-lg text-foreground leading-tight">
              {title}
            </h3>
          )}

          {features.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {features.map((feature, index) => (
                <span
                  key={index}
                  className="text-xs bg-muted px-2 py-1 rounded text-muted-foreground"
                >
                  {feature}
                </span>
              ))}
            </div>
          )}

          {size && (
            <p className="text-sm text-muted-foreground font-medium">{size}</p>
          )}

          {address && (
            <p className="text-sm text-muted-foreground">{address}</p>
          )}

          {price && (
            <p className="text-primary font-bold text-lg">{price}</p>
          )}

          <Button variant="default" className="w-full mt-4">
            MÁS INFORMACIÓN
          </Button>
        </div>
      )}
    </motion.div>
  );
};

export default PropertyCard;
