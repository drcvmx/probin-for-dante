import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import exploreImage from "@/assets/explore-properties.jpg";

const ExploreSection = () => {
  return (
    <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${exploreImage})` }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-navy-dark/70" />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative z-10 container-custom section-padding text-center"
      >
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-8 max-w-4xl mx-auto">
          ¡VISÍTANOS! PROPIEDADES EN LAS MEJORES UBICACIONES DE MÉXICO
        </h2>

        <Link to="/#properties">
          <Button variant="hero" size="lg">
            Explorar
          </Button>
        </Link>
      </motion.div>
    </section>
  );
};

export default ExploreSection;
