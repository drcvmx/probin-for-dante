import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import PitchSlide from "./PitchSlide";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import pitchClosingDesktop from "@/assets/pitch/pitch-closing-desktop.jpg";
import pitchClosingTablet from "@/assets/pitch/pitch-closing-tablet.jpg";
import pitchClosingMobile from "@/assets/pitch/pitch-closing-mobile.jpg";

const PitchClosing = () => {
  const navigate = useNavigate();
  
  const nextSteps = [
    "Aprobación de paquete de servicio",
    "Definición de presupuesto mensual de pauta",
    "Selección del primer desarrollo a escalar",
  ];

  return (
    <>
      {/* Closing statement slide with responsive image */}
      <section 
        id="pitch-slide-10" 
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Responsive Background Image */}
        <div className="absolute inset-0">
          <picture>
            <source media="(max-width: 640px)" srcSet={pitchClosingMobile} />
            <source media="(max-width: 1024px)" srcSet={pitchClosingTablet} />
            <img
              src={pitchClosingDesktop}
              alt="Real Estate Success"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </picture>
        </div>

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30" />

        {/* Content */}
        <div className="max-w-4xl mx-auto text-center relative z-10 px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <span className="inline-block text-xs font-semibold tracking-[0.2em] text-primary uppercase mb-6">
              Conclusión
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 sm:mb-8 leading-tight">
              Control, velocidad y ejecución.
            </h2>
            <div className="w-16 sm:w-24 h-1 bg-primary mx-auto mb-6 sm:mb-8" />
            <p className="text-lg sm:text-xl md:text-2xl text-white/80 font-light max-w-2xl mx-auto">
              Así se opera el crecimiento inmobiliario en 2026.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Next steps slide */}
      <PitchSlide variant="muted" id="pitch-slide-11">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-center mb-8 sm:mb-12"
          >
            <span className="inline-block text-xs font-semibold tracking-[0.2em] text-primary uppercase mb-4">
              Acción
            </span>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-navy-dark mb-4">
              Próximo Paso
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg">
              Para arrancar la operación 2026, necesitamos:
            </p>
          </motion.div>

          <Card className="p-6 sm:p-8 bg-background shadow-card border-t-4 border-t-primary">
            <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
              {nextSteps.map((step, index) => (
                <motion.li
                  key={step}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1, duration: 0.4 }}
                  className="flex items-center gap-3 sm:gap-4 text-base sm:text-lg"
                >
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-primary" strokeWidth={1.5} />
                  </div>
                  <span className="text-foreground">{step}</span>
                </motion.li>
              ))}
            </ul>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="text-center"
            >
              <Button size="lg" className="btn-hero group w-full sm:w-auto" onClick={() => navigate("/")}>
                Comenzar
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </Card>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="mt-8 sm:mt-12 text-center text-xs sm:text-sm text-muted-foreground"
          >
            PROBIN REAL ESTATE — Onboarding 2026
          </motion.p>
        </div>
      </PitchSlide>
    </>
  );
};

export default PitchClosing;
