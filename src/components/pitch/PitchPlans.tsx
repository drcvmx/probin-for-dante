import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { projects } from "@/data/projects";

const project = projects.find(p => p.id === "unico-privee")!;

const PitchPlans = () => {
  const plans = [
    {
      name: "Avanzado",
      subtitle: "Full Marketing",
      price: "$12,500",
      period: "MXN / mes",
      features: [
        "Sitios web ilimitados (alta calidad)",
        "1 UGC profesional cada 2 meses",
        "Tráfico para pauta publicitaria",
        "Revisión semanal de fórmulas",
        "Producción de artes para Ads",
      ],
      highlight: false,
    },
    {
      name: "Ultra",
      subtitle: "Full Marketing + Redes",
      price: "$15,000",
      period: "MXN / mes",
      features: [
        "Todo lo del plan Avanzado",
        "4 contenidos quincenales",
        "8 contenidos mensuales para redes",
        "Gestión integral de presencia digital",
      ],
      highlight: true,
    },
  ];

  return (
    <section 
      id="pitch-slide-2"
      className="py-20 bg-white"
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
              style={{ color: `hsl(${project.theme.primary})` }}
            >
              Planes de <span className="italic">Servicio</span> 2026
            </h2>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
              Dos opciones diseñadas para escalar la operación de marketing inmobiliario.
            </p>
          </motion.div>

          {/* Responsive Grid - 1 column mobile, 2 columns tablet/desktop */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
                className="h-full"
              >
                <div
                  className={`p-6 sm:p-8 h-full rounded-2xl transition-transform hover:scale-[1.02] ${
                    plan.highlight ? "relative" : ""
                  }`}
                  style={{ 
                    backgroundColor: `hsl(${project.theme.primary})`,
                    boxShadow: plan.highlight ? `0 0 0 3px hsl(${project.theme.accent})` : undefined,
                  }}
                >
                  {plan.highlight && (
                    <Badge 
                      className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1"
                      style={{ 
                        backgroundColor: `hsl(${project.theme.accent})`,
                        color: `hsl(${project.theme.primary})`
                      }}
                    >
                      Recomendado
                    </Badge>
                  )}
                  <div className="text-center mb-6">
                    <h3 
                      className="font-light text-xl sm:text-2xl mb-1"
                      style={{ color: `hsl(${project.theme.accent})` }}
                    >
                      {plan.name}
                    </h3>
                    <p 
                      className="text-sm mb-4 opacity-70"
                      style={{ color: `hsl(${project.theme.accent})` }}
                    >
                      {plan.subtitle}
                    </p>
                    <div className="flex items-baseline justify-center gap-1">
                      <span 
                        className="text-3xl sm:text-4xl font-light"
                        style={{ color: `hsl(${project.theme.accent})` }}
                      >
                        {plan.price}
                      </span>
                      <span 
                        className="text-sm opacity-60"
                        style={{ color: `hsl(${project.theme.accent})` }}
                      >
                        {plan.period}
                      </span>
                    </div>
                  </div>
                  <ul className="space-y-3">
                    {plan.features.map((feature, i) => (
                      <motion.li 
                        key={feature} 
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 * i }}
                        className="flex items-start gap-3 text-sm"
                        style={{ color: `hsl(${project.theme.accent})` }}
                      >
                        <div 
                          className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                          style={{ backgroundColor: `hsl(${project.theme.accent})` }}
                        >
                          <Check 
                            className="w-3 h-3" 
                            strokeWidth={3}
                            style={{ color: `hsl(${project.theme.primary})` }}
                          />
                        </div>
                        <span className="opacity-90">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PitchPlans;
