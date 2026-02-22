import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { MapPin, ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";

// Import location images
import locationDelValle from "@/assets/location-del-valle.jpg";
import locationBenitoJuarez from "@/assets/location-benito-juarez.jpg";
import locationPortales from "@/assets/location-portales.jpg";
import locationMiravalle from "@/assets/location-miravalle.jpg";
import locationPortalesOriente from "@/assets/location-portales-oriente.jpg";

// Location image mapping based on project locations
const locationImages: Record<string, string> = {
  "Del Valle, CDMX": locationDelValle,
  "Benito Juárez, CDMX": locationBenitoJuarez,
  "Portales, Benito Juárez, CDMX": locationPortales,
  "Miravalle, CDMX": locationMiravalle,
  "Portales Oriente, CDMX": locationPortalesOriente,
};

// Group projects by location and get unique locations with project count
const getLocationData = () => {
  const locationMap = new Map<string, { projects: typeof projects }>();
  
  projects.forEach((project) => {
    const locationKey = project.location;
    if (!locationMap.has(locationKey)) {
      locationMap.set(locationKey, { projects: [] });
    }
    locationMap.get(locationKey)!.projects.push(project);
  });

  return Array.from(locationMap.entries()).map(([name, data]) => ({
    name,
    propertyCount: data.projects.length,
    image: locationImages[name] || data.projects[0]?.heroImage,
    projectSlugs: data.projects.map(p => p.slug),
  }));
};

const LocationsSection = () => {
  const locations = getLocationData();

  return (
    <section className="section-padding bg-secondary">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="title-section text-foreground">
            ¿DÓNDE QUIERES VIVIR?
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mt-4">
            Descubre nuestros desarrollos en las mejores zonas de la CDMX
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {locations.map((location, index) => (
            <motion.div
              key={location.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Link
                to={`/proyecto/${location.projectSlugs[0]}`}
                className="group relative overflow-hidden rounded-xl cursor-pointer aspect-[3/2] block"
              >
                {/* Background Image */}
                <img
                  src={location.image}
                  alt={location.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                  <div className="flex items-center gap-2 text-white/80 text-sm mb-2">
                    <MapPin size={14} />
                    <span>CDMX</span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold mb-2">{location.name}</h3>
                  <div className="flex items-center gap-2 text-white/80 text-sm group-hover:text-primary transition-colors">
                    <span>
                      {location.propertyCount} {location.propertyCount === 1 ? 'proyecto' : 'proyectos'}
                    </span>
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LocationsSection;
