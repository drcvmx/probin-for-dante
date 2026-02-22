import { motion } from "framer-motion";
import { Building, TreeDeciduous, Car, Users, Home, Leaf } from "lucide-react";
import { projects } from "@/data/projects";

const niuaProject = projects.find(p => p.id === "niua")!;

const highlights = [
  { icon: Building, label: "81 departamentos", description: "En dos torres de seis niveles" },
  { icon: TreeDeciduous, label: "Patio central", description: "Con diseño de paisaje único" },
  { icon: Users, label: "2 Roof Gardens", description: "Para adultos y familias" },
  { icon: Car, label: "115 cajones", description: "5 medios sótanos" },
  { icon: Home, label: "Terrazas y balcones", description: "Contacto con el exterior" },
  { icon: Leaf, label: "Áreas verdes", description: "En todos los niveles" },
];

const NiuaDescription = () => {
  return (
    <section id="descripcion" className="section-padding bg-background">
      <div className="container-custom">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{ color: `hsl(${niuaProject.theme.accent})` }}
          >
            DESCRIPCIÓN GENERAL
          </h2>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
          {/* Left Column - Description */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <p className="text-lg leading-relaxed text-foreground">
              El desarrollo cuenta con <strong>81 departamentos</strong> distribuidos en dos torres de seis niveles cada una, con gran variedad de amenidades para uso de todos los habitantes.
            </p>
            
            <p className="text-lg leading-relaxed text-muted-foreground">
              El principal atractivo de NIUA apartments son sus amplios espacios exteriores, los cuales cuentan con múltiples áreas verdes, entre ellas un <strong>patio central</strong> que gracias a su diseño de paisaje nos transporta fuera de esta ciudad.
            </p>

            <p className="text-lg leading-relaxed text-muted-foreground">
              El diseño juega con los niveles para lograr que la vegetación del patio no se encuentre únicamente en la planta baja, sino que se extienda a todos los niveles del edificio.
            </p>

            <p className="text-lg leading-relaxed text-muted-foreground">
              De esta manera, <strong>todos los departamentos cuentan con vista al paisaje verde</strong>, proporcionando una sensación de amplitud y libertad dentro de la misma vivienda.
            </p>
          </motion.div>

          {/* Right Column - More Description */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-lg leading-relaxed text-foreground">
              NIUA apartments ofrece espacios tanto de <strong>coworking como lúdicos</strong> para que los habitantes no tengan la necesidad de salir de casa y no se sientan encerrados dentro de ellas.
            </p>

            <p className="text-lg leading-relaxed text-muted-foreground">
              Cuenta con <strong>dos roof gardens</strong>, uno para el uso exclusivo de adultos y el otro más enfocado a los pequeños.
            </p>

            <p className="text-lg leading-relaxed text-muted-foreground">
              Cada departamento, al tener vista hacia el patio central, ofrece un contacto con el exterior, ya sea por medio de <strong>terrazas, balcones o ventanales</strong>.
            </p>

            <p className="text-lg leading-relaxed text-muted-foreground">
              El conjunto cuenta con <strong>5 medios sótanos</strong> y espacio para <strong>115 autos</strong>.
            </p>
          </motion.div>
        </div>

        {/* Highlights Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
        >
          {highlights.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 * index }}
              className="text-center p-4"
            >
              <div 
                className="w-14 h-14 rounded-full mx-auto mb-3 flex items-center justify-center"
                style={{ backgroundColor: `hsl(${niuaProject.theme.primary} / 0.1)` }}
              >
                <item.icon 
                  size={26} 
                  style={{ color: `hsl(${niuaProject.theme.primary})` }}
                />
              </div>
              <p 
                className="font-bold text-sm"
                style={{ color: `hsl(${niuaProject.theme.accent})` }}
              >
                {item.label}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default NiuaDescription;