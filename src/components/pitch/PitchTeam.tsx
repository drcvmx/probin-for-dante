import { motion, AnimatePresence } from "framer-motion";
import { Building2, Megaphone, Code, UserCheck, Handshake } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import { useMobileCarousel } from "@/hooks/useMobileCarousel";
import pitchTeamDesktop from "@/assets/pitch/pitch-team-desktop.jpg";
import pitchTeamTablet from "@/assets/pitch/pitch-team-tablet.jpg";
import pitchTeamMobile from "@/assets/pitch/pitch-team-mobile.jpg";

// NIUA Theme: Olive Green - Light background like NIUA project
const theme = {
  primary: "68 45% 52%",
  accent: "30 50% 35%",
};

const PitchTeam = () => {
  const isMobile = useIsMobile();
  
  const team = [
    {
      name: "David",
      role: "Dirección Estratégica",
      icon: Building2,
      responsibilities: [
        "Captación de inmuebles",
        "Dirección de contenidos",
        "Definición de presupuesto publicitario",
        "Coordinación con equipo de ventas",
        "Aprobación final de anuncios y UGC",
      ],
    },
    {
      name: "Nicole",
      role: "Operaciones de Tráfico",
      icon: Megaphone,
      responsibilities: [
        "Dirección de operaciones (DIGIMEX)",
        "Control de narrativa publicitaria",
        "Preautorización de UGC",
        "Validación de resultados",
      ],
    },
    {
      name: "Alex",
      role: "Desarrollo y Diseño",
      icon: Code,
      responsibilities: [
        "Dirección de desarrollo web",
        "Dirección de diseño gráfico",
        "Operación de tráfico",
      ],
    },
    {
      name: "Mariana",
      role: "Calificación de Leads",
      icon: UserCheck,
      responsibilities: [
        "Calificación de prospectos",
        "Feedback semanal de calidad",
        "Generación de citas",
      ],
    },
    {
      name: "Fabricio",
      role: "Cierre de Ventas",
      icon: Handshake,
      responsibilities: [
        "Atención de citas",
        "Cierre de anticipo",
        "Coordinación de firma y escritura",
      ],
    },
  ];

  const { activeIndex, goTo } = useMobileCarousel({
    totalItems: team.length,
    intervalMs: 4000,
    isMobile,
  });

  const renderCard = (member: typeof team[0], index: number) => (
    <motion.div
      key={member.name}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1 + index * 0.08, duration: 0.5 }}
      whileHover={{ scale: 1.03, y: -8 }}
      whileTap={{ scale: 1.01, y: -12 }}
      className="cursor-pointer h-full"
    >
      <div className="bg-muted/30 rounded-2xl p-6 sm:p-8 h-full hover:shadow-lg transition-all duration-300 flex flex-col">
        {/* Icon Circle - NIUA style with border */}
        <div className="flex items-center gap-4 mb-6">
          <div 
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 flex items-center justify-center shrink-0"
            style={{ borderColor: `hsl(${theme.primary})` }}
          >
            <member.icon 
              size={24}
              strokeWidth={1.5} 
              style={{ color: `hsl(${theme.primary})` }}
              className="sm:w-7 sm:h-7"
            />
          </div>
          <div>
            <h3 
              className="font-bold text-lg sm:text-xl"
              style={{ color: `hsl(${theme.accent})` }}
            >
              {member.name}
            </h3>
            <p className="text-sm text-muted-foreground">
              {member.role}
            </p>
          </div>
        </div>

        {/* Responsibilities */}
        <ul className="space-y-3 flex-grow">
          {member.responsibilities.map((resp) => (
            <li key={resp} className="text-sm text-muted-foreground flex items-start gap-3">
              <div 
                className="w-2 h-2 rounded-full mt-1.5 shrink-0"
                style={{ backgroundColor: `hsl(${theme.primary})` }}
              />
              <span className="text-foreground">{resp}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );

  return (
    <section 
      id="pitch-slide-1"
      className="min-h-screen flex items-center justify-center section-padding relative overflow-hidden"
    >
      {/* Optional: Responsive Background Image for Team section */}
      <div className="absolute inset-0 opacity-5">
        <picture>
          <source media="(max-width: 640px)" srcSet={pitchTeamMobile} />
          <source media="(max-width: 1024px)" srcSet={pitchTeamTablet} />
          <img
            src={pitchTeamDesktop}
            alt=""
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </picture>
      </div>
      <div className="absolute inset-0 bg-background/95" />
      <div className="container-custom w-full relative z-10 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          {/* Title - NIUA style */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 sm:mb-16"
          >
            <h2 
              className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4"
              style={{ color: `hsl(${theme.accent})` }}
            >
              EQUIPO DE TRABAJO
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto">
              Roles definidos con responsabilidades claras para una operación eficiente.
            </p>
          </motion.div>

          {/* Mobile Carousel */}
          {isMobile ? (
            <div className="mb-8">
              <div className="relative overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIndex}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    {renderCard(team[activeIndex], activeIndex)}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Dots Navigation */}
              <div className="flex justify-center gap-2 mt-6">
                {team.map((_, index) => (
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
                    aria-label={`Go to ${team[index].name}`}
                  />
                ))}
              </div>
            </div>
          ) : (
            /* Desktop Grid */
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              {team.map((member, index) => renderCard(member, index))}
            </div>
          )}

          {/* Icon Summary Row - Hidden on mobile, visible on tablet+ */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="hidden sm:grid grid-cols-5 gap-4 sm:gap-6"
          >
            {team.map((member, index) => (
              <motion.div
                key={`icon-${member.name}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 * index }}
                className="text-center p-2 sm:p-4"
              >
                <div 
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-full mx-auto mb-2 sm:mb-3 flex items-center justify-center"
                  style={{ backgroundColor: `hsl(${theme.primary} / 0.1)` }}
                >
                  <member.icon 
                    size={22} 
                    style={{ color: `hsl(${theme.primary})` }}
                    className="sm:w-6 sm:h-6"
                  />
                </div>
                <p 
                  className="font-bold text-xs sm:text-sm"
                  style={{ color: `hsl(${theme.accent})` }}
                >
                  {member.name}
                </p>
                <p className="text-xs text-muted-foreground mt-1 hidden sm:block">
                  {member.role.split(' ')[0]}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PitchTeam;
