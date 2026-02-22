import { motion } from "framer-motion";
import { FileText, Palette, Target, Users, Calendar, CheckCircle, ChevronRight } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

// EMPERADORES Theme: Dark zinc with lime accents
const theme = {
  primary: "75 70% 45%", // lime
  background: "240 6% 10%", // zinc-900
  backgroundDark: "0 0% 0%", // black
};

const PitchSystem = () => {
  const isMobile = useIsMobile();
  
  const steps = [
    { icon: FileText, label: "Brief", description: "Requisitos del proyecto" },
    { icon: Palette, label: "Producción", description: "Diseño + UGC + Landing" },
    { icon: Target, label: "Pauta", description: "Campañas en Meta/TikTok" },
    { icon: Users, label: "Leads", description: "Captación y calificación" },
    { icon: Calendar, label: "Citas", description: "Agendamiento de visitas" },
    { icon: CheckCircle, label: "Cierre", description: "Anticipo y escritura" },
  ];

  const renderStepCard = (step: typeof steps[0], index: number) => (
    <motion.div
      key={step.label}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      whileHover={!isMobile ? { scale: 1.05, y: -8 } : undefined}
      whileTap={!isMobile ? { scale: 1.02, y: -4 } : undefined}
      className="group cursor-pointer"
    >
      <div 
        className="rounded-xl p-4 sm:p-6 text-center transition-all duration-300 border"
        style={{ 
          backgroundColor: `hsl(${theme.background})`,
          borderColor: `hsl(${theme.primary} / 0.2)`
        }}
      >
        <div 
          className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-3 sm:mb-4 rounded-lg flex items-center justify-center transition-colors"
          style={{ backgroundColor: `hsl(${theme.primary} / 0.1)` }}
        >
          <step.icon className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: `hsl(${theme.primary})` }} />
        </div>
        <h4 className="font-semibold text-xs sm:text-sm mb-1 text-white">{step.label}</h4>
        <p className="text-[10px] sm:text-xs text-white/50">{step.description}</p>
      </div>
    </motion.div>
  );

  return (
    <section 
      id="pitch-slide-6"
      className="min-h-screen flex items-center justify-center section-padding relative overflow-hidden"
      style={{ backgroundColor: `hsl(${theme.background})` }}
    >
      <div className="container-custom w-full relative z-10 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          {/* Title - Emperadores style */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8 sm:mb-10 lg:mb-16"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
              Sistema Operativo <span style={{ color: `hsl(${theme.primary})` }}>PROBIN 2026</span>
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto text-sm sm:text-base">
              Flujo de trabajo estructurado para cada desarrollo inmobiliario.
            </p>
          </motion.div>

          {/* Desktop flow - Large screens */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="hidden lg:block"
          >
            <div 
              className="rounded-2xl overflow-hidden border"
              style={{ 
                backgroundColor: `hsl(${theme.backgroundDark})`,
                borderColor: `hsl(${theme.primary} / 0.2)`
              }}
            >
              {/* Header */}
              <div 
                className="p-6 flex items-center justify-between"
                style={{ borderBottom: `1px solid hsl(${theme.primary} / 0.2)` }}
              >
                <h3 className="text-2xl font-bold text-white">
                  FLUJO DE <span style={{ color: `hsl(${theme.primary})` }}>TRABAJO</span>
                </h3>
                <div 
                  className="h-1 w-20 rounded-full"
                  style={{ background: `linear-gradient(to right, hsl(${theme.primary}), hsl(${theme.primary} / 0.5))` }}
                />
              </div>

              {/* Steps */}
              <div className="p-8 flex items-center justify-between">
                {steps.map((step, index) => (
                  <motion.div
                    key={step.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.1, duration: 0.4 }}
                    whileHover={{ scale: 1.15, y: -6 }}
                    whileTap={{ scale: 1.1, y: -10 }}
                    className="flex items-center cursor-pointer group"
                  >
                    <div className="text-center">
                      <div 
                        className="w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-3 transition-all duration-300"
                        style={{ backgroundColor: `hsl(${theme.primary} / 0.1)` }}
                      >
                        <step.icon 
                          className="w-7 h-7 transition-colors"
                          style={{ color: `hsl(${theme.primary})` }}
                          strokeWidth={1.5}
                        />
                      </div>
                      <h4 className="font-semibold text-sm mb-1 text-white">{step.label}</h4>
                      <p className="text-xs text-white/50 max-w-[100px]">{step.description}</p>
                    </div>
                    {index < steps.length - 1 && (
                      <ChevronRight className="w-6 h-6 mx-4" style={{ color: `hsl(${theme.primary} / 0.5)` }} />
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Mobile & Tablet Grid - Compact cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 lg:hidden">
            {steps.map((step, index) => renderStepCard(step, index))}
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="mt-8 sm:mt-12"
          >
            <div 
              className="rounded-2xl p-6 sm:p-8 text-center border"
              style={{ 
                backgroundColor: `hsl(${theme.backgroundDark})`,
                borderColor: `hsl(${theme.primary} / 0.2)`
              }}
            >
              <p className="text-base sm:text-lg text-white/80 mb-4 sm:mb-6">
                Ciclo completo: de Brief a Cierre
              </p>
              <div className="flex flex-wrap gap-2 sm:gap-3 justify-center">
                {["Semanas, no meses", "Proceso optimizado", "Resultados medibles"].map((tag, i) => (
                  <span
                    key={i}
                    className="px-3 sm:px-4 py-2 text-xs sm:text-sm rounded-full border"
                    style={{ 
                      backgroundColor: `hsl(${theme.primary} / 0.1)`,
                      color: `hsl(${theme.primary})`,
                      borderColor: `hsl(${theme.primary} / 0.2)`
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PitchSystem;