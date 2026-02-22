import { motion } from "framer-motion";
import hogarImg from "@/assets/projects/privada-portales-interior-comedor.png";
import ctaImg from "@/assets/projects/privada-portales-fachada-detalle.png";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";

const features = [
  "Lobby Hall",
  "Salón de Usos Múltiples",
  "Gimnasio",
  "Roof Garden",
  "Juegos Infantiles",
  "Área de Asadores",
  "Cafetería | Terraza",
  "Pet Garden",
  "Cancha de Fútbol",
  "2 Elevadores",
  "Circuito Cerrado",
  "Vigilancia 24 hrs",
  "Estacionamiento Bicicletas y Motocicletas",
  "Acabados de lujo",
  "Parques, escuelas y servicios cercanos",
  "Privilegiada ubicación",
];

const PrivadaPortalesFeatures = () => {
  return (
    <>
      {/* Más que un hogar */}
      <section className="relative" style={{ backgroundColor: "hsl(0, 0%, 8%)" }}>
        <div className="grid md:grid-cols-2">
          <div className="relative min-h-[400px] md:min-h-[600px]">
            <img
              src={hogarImg}
              alt="Interior Privada Portales"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center px-8 md:px-16 py-16"
          >
            <p className="text-white/60 text-sm tracking-[0.3em] mb-2">MÁS QUE UN</p>
            <h2
              className="text-5xl md:text-6xl text-white font-bold mb-10"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              hogar
            </h2>
            <ul className="space-y-2">
              {features.map((f) => (
                <li key={f} className="text-white/80 text-sm flex items-start gap-2">
                  <span className="text-white/40 mt-0.5">•</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="relative h-[50vh] md:h-[60vh]">
        <img
          src={ctaImg}
          alt="El hogar que siempre soñaste"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0 flex items-center justify-center md:justify-end"
          style={{ background: "linear-gradient(to left, hsl(0, 0%, 10%, 0.7) 30%, transparent 70%)" }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center md:text-right md:mr-20 px-6"
          >
            <p className="text-white/70 text-sm tracking-[0.2em] mb-2">EL HOGAR QUE SIEMPRE</p>
            <h2
              className="text-5xl md:text-6xl text-white font-bold mb-8"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              soñaste.
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-end">
              <Button
                size="lg"
                className="bg-white/10 backdrop-blur-sm border border-white/30 text-white hover:bg-white/20 font-light tracking-wider"
                onClick={() => document.querySelector("#contacto")?.scrollIntoView({ behavior: "smooth" })}
              >
                Solicitar Información
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 text-white bg-transparent hover:bg-white/10 font-light tracking-wider"
                asChild
              >
                <a href="https://wa.me/525591613242" target="_blank" rel="noopener noreferrer">
                  <Phone className="w-4 h-4 mr-2" />
                  WhatsApp
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default PrivadaPortalesFeatures;
