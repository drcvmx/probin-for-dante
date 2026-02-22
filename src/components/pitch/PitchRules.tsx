import { motion } from "framer-motion";
import { Megaphone, Globe, Video, Share2, Lock } from "lucide-react";

// BÉLGICA Theme: Light background with orange accents
const theme = {
  primary: "25 85% 52%",
  accent: "40 70% 50%",
};

const PitchRules = () => {
  const rules = [
    {
      icon: Megaphone,
      title: "Set de anuncios de lanzamiento",
      description: "Campaña estructurada en Meta Ads desde el día uno",
    },
    {
      icon: Globe,
      title: "Landing page profesional",
      description: "WordPress con integración de WhatsApp + Calendly",
    },
    {
      icon: Video,
      title: "1 a 3 UGC de campaña",
      description: "Contenido generado por usuarios para pauta",
    },
    {
      icon: Share2,
      title: "Contenido en Meta y TikTok",
      description: "Presencia activa en plataformas de alto alcance",
    },
  ];

  const renderCard = (rule: typeof rules[0], index: number) => (
    <motion.div
      key={rule.title}
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1 + index * 0.1, duration: 0.5 }}
      whileHover={{ scale: 1.03, y: -8 }}
      whileTap={{ scale: 1.01, y: -4 }}
      className="cursor-pointer h-full"
    >
      <div className="bg-background rounded-lg overflow-hidden shadow-lg group border border-gray-100 p-6 h-full hover:shadow-xl transition-all duration-300">
        <div className="flex items-start gap-4">
          {/* Icon with orange background */}
          <div 
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg flex items-center justify-center shrink-0"
            style={{ backgroundColor: `hsl(${theme.primary})` }}
          >
            <rule.icon 
              className="w-6 h-6 sm:w-7 sm:h-7 text-white" 
              strokeWidth={1.5}
            />
          </div>
          <div className="flex-1">
            <h3 
              className="font-medium text-base sm:text-lg mb-2 tracking-wide"
              style={{ 
                fontFamily: "'Josefin Sans', sans-serif",
                color: `hsl(${theme.primary})` 
              }}
            >
              {rule.title}
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">{rule.description}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );

  return (
    <section 
      id="pitch-slide-3"
      className="min-h-screen flex items-center justify-center section-padding relative overflow-hidden bg-white"
    >
      <div className="container-custom w-full relative z-10 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          {/* Title - Bélgica style */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 sm:mb-12"
          >
            <h2 
              className="text-3xl sm:text-4xl md:text-5xl text-center mb-4 sm:mb-6 tracking-wide"
              style={{ fontFamily: "'Josefin Sans', sans-serif" }}
            >
              <span className="text-gray-800 font-light">REGLAS </span>
              <span 
                className="font-medium"
                style={{ color: `hsl(${theme.primary})` }}
              >
                OPERATIVAS
              </span>
            </h2>
            <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Cada nuevo desarrollo que se paute debe contar con estos elementos mínimos.
            </p>
          </motion.div>

          {/* Grid for all screens - no carousel */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {rules.map((rule, index) => renderCard(rule, index))}
          </div>

          {/* Bottom CTA - Orange text on white background */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="mt-8 sm:mt-12"
          >
            <div className="text-center">
              <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="flex items-center justify-center gap-2 px-4 py-2 rounded-full border-2"
                  style={{ 
                    borderColor: `hsl(${theme.primary})`,
                    color: `hsl(${theme.primary})`
                  }}
                >
                  <Lock className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="font-medium tracking-wide text-sm sm:text-base">No negociables</span>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="flex items-center justify-center gap-2 px-4 py-2 rounded-full border-2"
                  style={{ 
                    borderColor: `hsl(${theme.primary})`,
                    color: `hsl(${theme.primary})`
                  }}
                >
                  <span className="font-medium tracking-wide text-sm sm:text-base">Estándar mínimo de operación</span>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Closing statement */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="mt-6 sm:mt-8 text-gray-700 font-medium italic text-center text-sm sm:text-base"
          >
            Estos elementos garantizan una base sólida para el éxito de cada campaña.
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default PitchRules;