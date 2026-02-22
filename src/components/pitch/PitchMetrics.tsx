import { motion, AnimatePresence } from "framer-motion";
import { DollarSign, Wrench, Video, FileCheck, Tags } from "lucide-react";
import { projects } from "@/data/projects";
import { useIsMobile } from "@/hooks/use-mobile";
import { useMobileCarousel } from "@/hooks/useMobileCarousel";

const project = projects.find(p => p.id === "unico-privee")!;

const PitchMetrics = () => {
  const isMobile = useIsMobile();
  
  const metrics = [
    { icon: DollarSign, label: "Inversión total en pauta", placeholder: "$—" },
    { icon: Wrench, label: "Optimizaciones aplicadas", placeholder: "—" },
    { icon: Video, label: "Estatus UGC siguiente", placeholder: "—" },
    { icon: FileCheck, label: "Contenidos activos", placeholder: "—" },
    { icon: Tags, label: "Ajustes de precios", placeholder: "—" },
  ];

  const { activeIndex, goTo } = useMobileCarousel({
    totalItems: metrics.length,
    intervalMs: 3000,
    isMobile,
  });

  const reviewItems = [
    "Anuncios aprobados vs publicados",
    "Performance de campañas activas",
    "Calidad de leads generados",
    "Pipeline de producción de contenido",
  ];

  const renderCard = (metric: typeof metrics[0], index: number) => (
    <motion.div
      key={metric.label}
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
        <metric.icon 
          size={28} 
          style={{ color: `hsl(${project.theme.primary})` }}
        />
      </div>
      <p 
        className="text-2xl font-light mb-2 font-mono"
        style={{ color: `hsl(${project.theme.accent})` }}
      >
        {metric.placeholder}
      </p>
      <p 
        className="text-xs leading-tight opacity-80"
        style={{ color: `hsl(${project.theme.accent})` }}
      >
        {metric.label}
      </p>
    </motion.div>
  );

  return (
    <section 
      id="pitch-slide-4"
      className="py-20"
      style={{ backgroundColor: `hsl(${project.theme.primary})` }}
    >
      <div className="container-custom px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-center mb-10 sm:mb-16"
          >
            <h2 
              className="text-3xl sm:text-4xl md:text-5xl font-light mb-4"
              style={{ color: `hsl(${project.theme.accent})` }}
            >
              Métricas <span className="italic">Mensuales</span>
            </h2>
            <p 
              className="text-base sm:text-lg max-w-2xl mx-auto opacity-80"
              style={{ color: `hsl(${project.theme.accent})` }}
            >
              Indicadores clave para el control y seguimiento de la operación.
            </p>
          </motion.div>

          {/* Mobile Carousel */}
          {isMobile ? (
            <div className="max-w-xs mx-auto mb-10">
              <div className="relative overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIndex}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    {renderCard(metrics[activeIndex], activeIndex)}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Dots Navigation */}
              <div className="flex justify-center gap-2 mt-6">
                {metrics.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goTo(index)}
                    className="w-2.5 h-2.5 rounded-full transition-all duration-300"
                    style={{
                      backgroundColor: index === activeIndex 
                        ? `hsl(${project.theme.accent})` 
                        : `hsl(${project.theme.accent} / 0.3)`,
                      transform: index === activeIndex ? "scale(1.3)" : "scale(1)",
                    }}
                    aria-label={`Go to metric ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          ) : (
            /* Desktop Grid */
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 mb-10 sm:mb-12">
              {metrics.map((metric, index) => renderCard(metric, index))}
            </div>
          )}

          {/* Review Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="rounded-2xl p-6 sm:p-8"
            style={{ backgroundColor: `hsl(${project.theme.accent} / 0.1)` }}
          >
            <h4 
              className="font-light text-lg sm:text-xl mb-4"
              style={{ color: `hsl(${project.theme.accent})` }}
            >
              — Revisión mensual incluye —
            </h4>
            <ul className="grid sm:grid-cols-2 gap-3">
              {reviewItems.map((item, index) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * index }}
                  className="flex items-center gap-3 text-sm"
                  style={{ color: `hsl(${project.theme.accent})` }}
                >
                  <span 
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: `hsl(${project.theme.accent})` }}
                  />
                  <span className="opacity-80">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PitchMetrics;
