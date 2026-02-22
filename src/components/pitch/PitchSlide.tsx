import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface PitchSlideProps {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "muted" | "dark" | "gradient" | "image";
  id?: string;
  backgroundImage?: string;
}

const PitchSlide = ({ children, className, variant = "default", id, backgroundImage }: PitchSlideProps) => {
  const bgClasses = {
    default: "bg-background",
    muted: "bg-muted",
    dark: "bg-navy-dark text-white",
    gradient: "bg-gradient-to-br from-navy-dark via-navy to-navy-dark text-white",
  };

  return (
    <motion.section
      id={id}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={cn(
        "min-h-screen flex items-center justify-center section-padding relative overflow-hidden",
        !backgroundImage && bgClasses[variant],
        className
      )}
    >
      {/* Background image with overlay */}
      {backgroundImage && (
        <>
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${backgroundImage})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/50 to-black/30" />
        </>
      )}
      
      {/* Subtle grid pattern for non-dark variants */}
      {!backgroundImage && variant !== "dark" && variant !== "gradient" && (
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      )}
      
      <div className="container-custom w-full relative z-10">
        {children}
      </div>
    </motion.section>
  );
};

export default PitchSlide;
