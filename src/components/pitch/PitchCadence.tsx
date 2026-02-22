import { motion, AnimatePresence } from "framer-motion";
import { Calendar, BarChart3, Palette, MessageSquare } from "lucide-react";
import PitchSlide from "./PitchSlide";
import { Card } from "@/components/ui/card";
import { useIsMobile } from "@/hooks/use-mobile";
import { useMobileCarousel } from "@/hooks/useMobileCarousel";

// Using main site primary blue
const theme = {
  primary: "217 91% 60%",
  navy: "222 47% 31%",
};

const PitchCadence = () => {
  const isMobile = useIsMobile();
  
  const weeks = [
    {
      day: "Lunes",
      icon: Calendar,
      activities: [
        "Revisión de KPIs de la semana anterior",
        "Priorización de tareas semanales",
        "Sync con equipo de ventas",
      ],
    },
    {
      day: "Miércoles",
      icon: BarChart3,
      activities: [
        "Análisis de performance de campañas",
        "Optimizaciones de pauta",
        "Validación de calidad de leads",
      ],
    },
    {
      day: "Viernes",
      icon: Palette,
      activities: [
        "Revisión de contenido producido",
        "Aprobación de creativos",
        "Planificación de siguiente semana",
      ],
    },
    {
      day: "Continuo",
      icon: MessageSquare,
      activities: [
        "Calificación de prospectos",
        "Agendamiento de citas",
        "Seguimiento a leads calientes",
      ],
    },
  ];

  const { activeIndex, goTo } = useMobileCarousel({
    totalItems: weeks.length,
    intervalMs: 3500,
    isMobile,
  });

  const renderCard = (week: typeof weeks[0], index: number) => (
    <motion.div
      key={week.day}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
      whileHover={{ scale: 1.05, y: -8 }}
      whileTap={{ scale: 1.02, y: -12 }}
      className="cursor-pointer h-full"
    >
      <Card 
        className="p-6 h-full shadow-lg border-t-4 border-t-primary border-0 transition-colors duration-300"
        style={{ backgroundColor: `hsl(${theme.primary} / 0.1)` }}
      >
        <div className="flex items-center gap-3 mb-4">
          <div 
            className="w-10 h-10 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: `hsl(${theme.primary} / 0.2)` }}
          >
            <week.icon 
              className="w-5 h-5" 
              strokeWidth={1.5}
              style={{ color: `hsl(${theme.primary})` }}
            />
          </div>
          <h3 
            className="font-semibold"
            style={{ color: `hsl(${theme.navy})` }}
          >
            {week.day}
          </h3>
        </div>
        <ul className="space-y-2">
          {week.activities.map((activity) => (
            <li key={activity} className="text-sm flex items-start gap-2" style={{ color: `hsl(${theme.navy} / 0.7)` }}>
              <span 
                className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                style={{ backgroundColor: `hsl(${theme.primary})` }}
              />
              {activity}
            </li>
          ))}
        </ul>
      </Card>
    </motion.div>
  );

  return (
    <PitchSlide variant="muted" id="pitch-slide-7">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-center mb-10 sm:mb-12"
        >
          <span className="inline-block text-xs font-semibold tracking-[0.2em] text-primary uppercase mb-4">
            Ritmo de Trabajo
          </span>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-navy-dark mb-4">
            Cadencia Semanal
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto">
            Ritmo de trabajo estructurado para mantener la operación en movimiento.
          </p>
        </motion.div>

        {/* Mobile Carousel */}
        {isMobile ? (
          <div className="max-w-xs mx-auto">
            <div className="relative overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  {renderCard(weeks[activeIndex], activeIndex)}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Dots Navigation */}
            <div className="flex justify-center gap-2 mt-6">
              {weeks.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goTo(index)}
                  className="w-2.5 h-2.5 rounded-full transition-all duration-300"
                  style={{
                    backgroundColor: index === activeIndex 
                      ? `hsl(${theme.primary})` 
                      : `hsl(${theme.primary} / 0.3)`,
                    transform: index === activeIndex ? "scale(1.3)" : "scale(1)",
                  }}
                  aria-label={`Go to ${weeks[index].day}`}
                />
              ))}
            </div>
          </div>
        ) : (
          /* Desktop Grid */
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {weeks.map((week, index) => renderCard(week, index))}
          </div>
        )}
      </div>
    </PitchSlide>
  );
};

export default PitchCadence;
