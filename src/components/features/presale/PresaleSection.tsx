import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import presaleBuilding from "@/assets/presale-building.jpg";

const PresaleSection = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        <div className="grid lg:grid-cols-5 gap-12 items-center">
          {/* Text Content - 40% */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-6"
          >
            <h2 className="title-section text-foreground">
              ¡CONOCE NUESTRAS PREVENTAS!
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Invierte en tu nuevo hogar y mejora tu calidad de vida. 
              Aprovecha las primeras etapas de venta en el desarrollo de tu preferencia. 
              ¡Gana plusvalía y ahorra a futuro!
            </p>
            <Link to="/#cta">
              <Button variant="default" size="lg">
                Ver preventas
              </Button>
            </Link>
          </motion.div>

          {/* Image - 60% */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3 relative overflow-hidden rounded-2xl shadow-card-hover"
          >
            <img
              src={presaleBuilding}
              alt="Edificio en preventa"
              className="w-full h-full object-cover aspect-[16/10]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PresaleSection;
