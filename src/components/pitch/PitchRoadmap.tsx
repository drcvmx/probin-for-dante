import { motion } from "framer-motion";
import { Clock, Rocket, TrendingUp } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

// NIUA Theme: Light background with olive green accents
const theme = {
  primary: "68 45% 52%",
  accent: "30 50% 35%",
};

const PitchRoadmap = () => {
  const isMobile = useIsMobile();
  
  const phases = [
    {
      icon: Clock,
      period: "Días 1-90",
      title: "Fundamentos",
      progress: 33,
      tasks: [
        "Setup completo de landings y creativos",
        "Lanzamiento y optimización de campañas",
        "Validación de métricas base y KPIs",
        "Establecer procesos de revisión",
        "Primeros cierres y aprendizajes",
      ],
    },
    {
      icon: Rocket,
      period: "Días 91-180",
      title: "Consolidación",
      progress: 66,
      tasks: [
        "Escalamiento de campañas rentables",
        "Refinamiento de audiencias y copy",
        "Producción continua de contenido UGC",
        "Optimización de embudo de ventas",
        "Integración con equipo comercial",
      ],
    },
    {
      icon: TrendingUp,
      period: "Días 181-270",
      title: "Expansión",
      progress: 100,
      tasks: [
        "Sistema operando a escala completa",
        "Expansión a nuevos desarrollos",
        "Automatización de procesos clave",
        "Decisiones estratégicas basadas en data",
        "Evaluación de nuevos canales",
      ],
    },
  ];

  const renderCard = (phase: typeof phases[0], index: number) => (
    <motion.div
      key={phase.period}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1 + index * 0.15, duration: 0.5 }}
      whileHover={!isMobile ? { scale: 1.02, y: -4 } : undefined}
      className="h-full"
    >
      <div className="bg-muted/30 rounded-2xl p-5 sm:p-6 md:p-8 h-full hover:shadow-lg transition-all duration-300 flex flex-col overflow-hidden">
        {/* Header with icon - NIUA style circles */}
        <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
          <div 
            className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full border-2 flex items-center justify-center shrink-0"
            style={{ borderColor: `hsl(${theme.primary})` }}
          >
            <phase.icon 
              className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7"
              strokeWidth={1.5} 
              style={{ color: `hsl(${theme.primary})` }}
            />
          </div>
          <div className="min-w-0 flex-1">
            <p 
              className="text-xs sm:text-sm font-semibold truncate"
              style={{ color: `hsl(${theme.primary})` }}
            >
              {phase.period}
            </p>
            <h3 
              className="font-bold text-base sm:text-lg md:text-xl truncate"
              style={{ color: `hsl(${theme.accent})` }}
            >
              {phase.title}
            </h3>
          </div>
        </div>

        {/* Tasks list */}
        <ul className="space-y-2 sm:space-y-3 flex-grow">
          {phase.tasks.map((task) => (
            <li key={task} className="text-xs sm:text-sm text-muted-foreground flex items-start gap-2 sm:gap-3">
              <div 
                className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full mt-1.5 shrink-0"
                style={{ backgroundColor: `hsl(${theme.primary})` }}
              />
              <span className="text-foreground leading-tight">{task}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );

  return (
    <section 
      id="pitch-slide-9"
      className="min-h-screen flex items-center justify-center section-padding relative overflow-hidden bg-background"
    >
      <div className="container-custom w-full relative z-10 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          {/* Title - NIUA style */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8 sm:mb-10 md:mb-16"
          >
            <h2 
              className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4"
              style={{ color: `hsl(${theme.accent})` }}
            >
              ROADMAP 90 / 180 / 270 DÍAS
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
              Plan de implementación estructurado y realista.
            </p>
          </motion.div>

          {/* Progress bar - Hidden on mobile */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="hidden md:block mb-12 origin-left"
          >
            <div 
              className="h-2 rounded-full overflow-hidden"
              style={{ backgroundColor: `hsl(${theme.primary} / 0.2)` }}
            >
              <div 
                className="h-full rounded-full w-full"
                style={{ backgroundColor: `hsl(${theme.primary})` }}
              />
            </div>
            <div className="flex justify-between mt-3">
              <span className="text-xs text-muted-foreground">Inicio</span>
              <span className="text-xs font-medium" style={{ color: `hsl(${theme.primary})` }}>90 días</span>
              <span className="text-xs font-medium" style={{ color: `hsl(${theme.primary})` }}>180 días</span>
              <span className="text-xs font-medium" style={{ color: `hsl(${theme.accent})` }}>270 días</span>
            </div>
          </motion.div>

          {/* Cards Grid - Responsive */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {phases.map((phase, index) => renderCard(phase, index))}
          </div>

          {/* Icon Summary Row - Hidden on mobile */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="hidden md:grid grid-cols-3 gap-6 mt-16"
          >
            {phases.map((phase, index) => (
              <motion.div
                key={`icon-${phase.title}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 * index }}
                className="text-center p-4"
              >
                <div 
                  className="w-14 h-14 rounded-full mx-auto mb-3 flex items-center justify-center"
                  style={{ backgroundColor: `hsl(${theme.primary} / 0.1)` }}
                >
                  <phase.icon 
                    size={26} 
                    style={{ color: `hsl(${theme.primary})` }}
                  />
                </div>
                <p 
                  className="font-bold text-sm"
                  style={{ color: `hsl(${theme.accent})` }}
                >
                  {phase.title}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {phase.period}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PitchRoadmap;