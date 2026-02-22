import { motion } from "framer-motion";
import { 
  Users, 
  PartyPopper, 
  Laptop, 
  Sofa, 
  Flame, 
  Tv, 
  Gamepad2, 
  Baby, 
  Clock, 
  HeartPulse,
  Dumbbell,
  Home,
  UtensilsCrossed,
  ChefHat,
  WashingMachine,
  Bed,
  ShowerHead,
  LucideIcon
} from "lucide-react";
import { projects } from "@/data/projects";

const niuaProject = projects.find(p => p.id === "niua")!;

const iconMap: Record<string, LucideIcon> = {
  "users": Users,
  "party-popper": PartyPopper,
  "laptop": Laptop,
  "sofa": Sofa,
  "flame": Flame,
  "tv": Tv,
  "gamepad-2": Gamepad2,
  "baby": Baby,
  "clock": Clock,
  "heart-pulse": HeartPulse,
  "dumbbell": Dumbbell,
};

const departmentIconMap: Record<string, LucideIcon> = {
  "Estancia": Sofa,
  "Comedor": UtensilsCrossed,
  "Cocina Integral": ChefHat,
  "Closet de lavado": WashingMachine,
  "2 Recámaras con closet": Bed,
  "2 Baños completos": ShowerHead,
};

const NiuaAmenities = () => {
  return (
    <section id="amenidades" className="section-padding bg-background">
      <div className="container-custom">
        {/* Department Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{ color: `hsl(${niuaProject.theme.primary})` }}
          >
            Los departamentos cuentan con:
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mt-8">
            {niuaProject.departmentFeatures?.map((feature, index) => {
              const Icon = departmentIconMap[feature] || Home;
              return (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex flex-col items-center gap-3 p-4"
                >
                  <div 
                    className="w-16 h-16 rounded-full border-2 flex items-center justify-center"
                    style={{ borderColor: `hsl(${niuaProject.theme.primary})` }}
                  >
                    <Icon 
                      size={28} 
                      style={{ color: `hsl(${niuaProject.theme.primary})` }}
                    />
                  </div>
                  <span className="text-sm font-medium text-center text-foreground">
                    {feature}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Roof Gardens */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {niuaProject.roofGardens?.map((roofGarden, rgIndex) => (
            <motion.div
              key={roofGarden.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: rgIndex * 0.2 }}
              className="bg-muted/30 rounded-2xl p-8"
            >
              <h3 
                className="text-xl font-bold mb-6 text-center"
                style={{ color: `hsl(${niuaProject.theme.accent})` }}
              >
                {roofGarden.title}
              </h3>
              
              <div className="grid grid-cols-3 gap-4">
                {roofGarden.amenities.map((amenity, index) => {
                  const Icon = iconMap[amenity.icon] || Home;
                  return (
                    <div
                      key={amenity.name}
                      className="flex flex-col items-center gap-2 p-3"
                    >
                      <div 
                        className="w-12 h-12 rounded-full border-2 flex items-center justify-center"
                        style={{ borderColor: `hsl(${niuaProject.theme.primary})` }}
                      >
                        <Icon 
                          size={22} 
                          style={{ color: `hsl(${niuaProject.theme.primary})` }}
                        />
                      </div>
                      <span className="text-xs font-medium text-center text-muted-foreground">
                        {amenity.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Gym Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-muted/30 rounded-2xl p-8 text-center"
        >
          <h3 
            className="text-xl font-bold mb-6"
            style={{ color: `hsl(${niuaProject.theme.accent})` }}
          >
            Gimnasio con:
          </h3>
          
          <div className="flex justify-center gap-8">
            {niuaProject.gymFeatures?.map((feature, index) => (
              <div
                key={feature}
                className="flex flex-col items-center gap-3"
              >
                <div 
                  className="w-16 h-16 rounded-full border-2 flex items-center justify-center"
                  style={{ borderColor: `hsl(${niuaProject.theme.primary})` }}
                >
                  <Dumbbell 
                    size={28} 
                    style={{ color: `hsl(${niuaProject.theme.primary})` }}
                  />
                </div>
                <span className="text-sm font-medium text-foreground">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default NiuaAmenities;