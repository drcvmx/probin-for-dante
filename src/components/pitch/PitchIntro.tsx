import { motion } from "framer-motion";
import { TrendingUp, Zap, Settings } from "lucide-react";
import pitchHeroDesktop from "@/assets/pitch/pitch-hero-desktop.jpg";
import pitchHeroTablet from "@/assets/pitch/pitch-hero-tablet.jpg";
import pitchHeroMobile from "@/assets/pitch/pitch-hero-mobile.jpg";

const PitchIntro = () => {
  const pillars = [
    {
      icon: Settings,
      title: "Estructura",
      description: "Sistema probado con fórmulas que generan resultados consistentes",
    },
    {
      icon: Zap,
      title: "Velocidad",
      description: "Operación ágil para capitalizar oportunidades de mercado",
    },
    {
      icon: TrendingUp,
      title: "Ejecución",
      description: "Ciclos semanales de optimización y mejora continua",
    },
  ];

  return (
    <section id="pitch-slide-0" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Responsive Background Image */}
      <div className="absolute inset-0">
        <picture>
          <source media="(max-width: 640px)" srcSet={pitchHeroMobile} />
          <source media="(max-width: 1024px)" srcSet={pitchHeroTablet} />
          <img
            src={pitchHeroDesktop}
            alt="Modern luxury residential building"
            className="w-full h-full object-cover"
            loading="eager"
          />
        </picture>
      </div>

      {/* Overlay gradient - matching main site hero */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/20" />

      {/* Decorative elements */}
      <div className="absolute top-20 right-10 text-[200px] font-display font-bold text-white/5 select-none pointer-events-none hidden lg:block">
        '26
      </div>
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
        className="absolute left-0 top-1/2 w-32 h-0.5 bg-gradient-to-r from-primary to-transparent origin-left hidden md:block"
      />

      <div className="max-w-5xl mx-auto text-center pt-24 md:pt-32 relative z-10 px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        ></motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tight drop-shadow-2xl"
        >
          Onboarding
          <span className="block text-primary">2026</span>
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="w-16 sm:w-24 h-0.5 bg-primary mx-auto mb-6 sm:mb-8 origin-center"
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="text-base sm:text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-12 sm:mb-20 leading-relaxed drop-shadow-lg px-2"
        >
          Propuesta operativa basada en fórmulas probadas y resultados de años previos. En 2026, el mercado exige mayor
          velocidad operativa en marketing.
        </motion.p>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 + index * 0.15, duration: 0.5 }}
              className="group h-full"
            >
              <div className="relative p-6 sm:p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-primary/40 transition-all duration-500 hover:bg-white/10 h-full flex flex-col shadow-lg">
                <pillar.icon className="w-8 h-8 sm:w-10 sm:h-10 text-primary mb-4 sm:mb-5 mx-auto drop-shadow-md" strokeWidth={1.5} />
                <h3 className="font-semibold text-lg sm:text-xl text-white mb-2 sm:mb-3 drop-shadow">{pillar.title}</h3>
                <p className="text-xs sm:text-sm text-white/80 leading-relaxed flex-grow">{pillar.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.5 }}
          className="mt-12 sm:mt-20 text-base sm:text-lg font-medium text-white/90"
        >
          Nuestra ventaja: <span className="text-primary font-semibold">estructura + ejecución constante</span>.
        </motion.p>
      </div>
    </section>
  );
};

export default PitchIntro;
