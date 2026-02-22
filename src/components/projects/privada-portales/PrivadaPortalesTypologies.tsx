import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, BedDouble, Bath, Car, Maximize } from "lucide-react";

import tipo101 from "@/assets/projects/privada-portales-tipo-101.png";
import tipo102 from "@/assets/projects/privada-portales-tipo-102.png";
import tipo103 from "@/assets/projects/privada-portales-tipo-103.png";
import tipo106 from "@/assets/projects/privada-portales-tipo-106.png";
import tipo107 from "@/assets/projects/privada-portales-tipo-107.png";
import tipo108 from "@/assets/projects/privada-portales-tipo-108.png";
import tipoT1 from "@/assets/projects/privada-portales-tipo-t1.png";
import tipoT2 from "@/assets/projects/privada-portales-tipo-t2.png";
import tipoT3 from "@/assets/projects/privada-portales-tipo-t3.png";
import tipoT4 from "@/assets/projects/privada-portales-tipo-t4.png";
import tipoT5 from "@/assets/projects/privada-portales-tipo-t5.png";
import tipoT6 from "@/assets/projects/privada-portales-tipo-t6.png";

const typologies = [
  {
    id: "101",
    name: "Depto 101",
    image: tipo101,
    bedrooms: 3,
    bathrooms: 3,
    parking: 1,
    extras: ["Patio"],
    areas: [
      { label: "Habitables", value: "93.00 m²" },
      { label: "Patio", value: "29.00 m²" },
    ],
    total: "122.00 m²",
  },
  {
    id: "102",
    name: "Depto 102",
    image: tipo102,
    bedrooms: 2,
    bathrooms: 2,
    parking: 1,
    extras: ["Patio"],
    areas: [
      { label: "Habitables", value: "63.00 m²" },
      { label: "Patio", value: "20.00 m²" },
    ],
    total: "83.00 m²",
  },
  {
    id: "103",
    name: "Depto 103",
    image: tipo103,
    bedrooms: 1,
    bathrooms: 1.5,
    parking: 1,
    extras: ["Balcón Exterior"],
    areas: [
      { label: "Habitables", value: "49.00 m²" },
      { label: "Balcón", value: "17.00 m²" },
    ],
    total: "66.00 m²",
  },
  {
    id: "106",
    name: "Depto 106",
    image: tipo106,
    bedrooms: 2,
    bathrooms: 2,
    parking: 1,
    extras: ["Patio", "Balcón Exterior"],
    areas: [
      { label: "Habitables", value: "71.00 m²" },
      { label: "Patio", value: "17.00 m²" },
      { label: "Balcón", value: "7.00 m²" },
    ],
    total: "95.00 m²",
  },
  {
    id: "107",
    name: "Depto 107",
    image: tipo107,
    bedrooms: 2,
    bathrooms: 2.5,
    parking: 1,
    extras: ["2 Patios"],
    areas: [
      { label: "Habitables", value: "78.00 m²" },
      { label: "Patios", value: "31.00 m²" },
    ],
    total: "109.00 m²",
  },
  {
    id: "108",
    name: "Depto 108",
    image: tipo108,
    bedrooms: 2,
    bathrooms: 2.5,
    parking: 1,
    extras: ["2 Patios"],
    areas: [
      { label: "Habitables", value: "76.00 m²" },
      { label: "Patios", value: "31.00 m²" },
    ],
    total: "107.00 m²",
  },
  {
    id: "Tipo 1",
    name: "Depto Tipo 1",
    image: tipoT1,
    bedrooms: 3,
    bathrooms: 3,
    parking: 1,
    extras: ["Balcón"],
    units: ["201", "301", "401", "501", "601"],
    areas: [
      { label: "Habitables", value: "93.00 m²" },
      { label: "Balcón", value: "5.00 m²" },
    ],
    total: "98.00 m²",
  },
  {
    id: "Tipo 2",
    name: "Depto Tipo 2",
    image: tipoT2,
    bedrooms: 2,
    bathrooms: 2,
    parking: 1,
    extras: ["Balcón Francés"],
    units: ["202", "302", "402", "502", "602"],
    areas: [
      { label: "Habitables", value: "63.00 m²" },
    ],
    total: "63.00 m²",
  },
  {
    id: "Tipo 3",
    name: "Depto Tipo 3",
    image: tipoT3,
    bedrooms: 2,
    bathrooms: 2,
    parking: 1,
    extras: ["Balcón Exterior"],
    units: ["203", "303", "403", "503", "603", "703"],
    areas: [
      { label: "Habitables", value: "63.00 m²" },
      { label: "Balcón", value: "17.00 m²" },
    ],
    total: "80.00 m²",
  },
  {
    id: "Tipo 4",
    name: "Depto Tipo 4",
    image: tipoT4,
    bedrooms: 1,
    bathrooms: 1,
    parking: 1,
    extras: ["Balcón Exterior"],
    units: ["204", "304", "404", "504", "604", "704"],
    areas: [
      { label: "Habitables", value: "52.00 m²" },
      { label: "Balcón", value: "8.00 m²" },
    ],
    total: "60.00 m²",
  },
  {
    id: "Tipo 5",
    name: "Depto Tipo 5",
    image: tipoT5,
    bedrooms: 2,
    bathrooms: 2.5,
    parking: 1,
    extras: ["2 Niveles", "2 Balcones Exteriores"],
    units: ["205", "405", "605"],
    areas: [
      { label: "Habitables PB", value: "37.75 m²" },
      { label: "Habitables PA", value: "34.35 m²" },
      { label: "Balcones", value: "21.00 m²" },
    ],
    total: "93.10 m²",
  },
  {
    id: "Tipo 6",
    name: "Depto Tipo 6",
    image: tipoT6,
    bedrooms: 2,
    bathrooms: 2,
    parking: 1,
    extras: ["Balcón Exterior"],
    units: ["206", "306", "406", "506", "606"],
    areas: [
      { label: "Habitables", value: "71.00 m²" },
      { label: "Balcón", value: "7.00 m²" },
    ],
    total: "78.00 m²",
  },
];

const PrivadaPortalesTypologies = () => {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? typologies.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === typologies.length - 1 ? 0 : c + 1));

  const t = typologies[current];

  return (
    <section className="py-20 px-6" style={{ backgroundColor: "hsl(0, 0%, 6%)" }}>
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-sm tracking-[0.4em] text-white/70 mb-12 text-center"
        >
          T I P O L O G Í A S
        </motion.h2>

        {/* Carousel */}
        <div className="relative">
          {/* Navigation arrows */}
          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white rounded-full p-3 transition-colors -translate-x-1/2 md:translate-x-0"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white rounded-full p-3 transition-colors translate-x-1/2 md:translate-x-0"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <AnimatePresence mode="wait">
            <motion.div
              key={t.id}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col md:flex-row gap-8 items-center px-8 md:px-16"
            >
              {/* Image */}
              <div className="w-full md:w-3/5">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-full rounded-lg"
                />
              </div>

              {/* Details */}
              <div className="w-full md:w-2/5 text-white">
                <h3
                  className="text-4xl md:text-5xl font-bold mb-1"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {t.id}
                </h3>
                {t.units && (
                  <p className="text-white/50 text-sm mb-4">
                    Deptos: {t.units.join(", ")}
                  </p>
                )}

                <div className="flex flex-wrap gap-4 my-6">
                  <div className="flex items-center gap-2 text-white/80">
                    <BedDouble className="w-4 h-4" />
                    <span className="text-sm">{t.bedrooms} Rec.</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/80">
                    <Bath className="w-4 h-4" />
                    <span className="text-sm">{t.bathrooms} Baños</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/80">
                    <Car className="w-4 h-4" />
                    <span className="text-sm">{t.parking} Est.</span>
                  </div>
                </div>

                {t.extras.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-6">
                    {t.extras.map((e) => (
                      <span
                        key={e}
                        className="text-xs tracking-wider px-3 py-1 rounded-full border border-white/20 text-white/70"
                      >
                        {e}
                      </span>
                    ))}
                  </div>
                )}

                <div className="w-full h-px bg-white/15 mb-4" />

                <div className="space-y-1 mb-4">
                  {t.areas.map((a) => (
                    <div key={a.label} className="flex justify-between text-sm text-white/70">
                      <span>{a.label}</span>
                      <span>{a.value}</span>
                    </div>
                  ))}
                </div>

                <div className="flex justify-between items-center pt-2 border-t border-white/15">
                  <div className="flex items-center gap-2 text-white">
                    <Maximize className="w-4 h-4" />
                    <span className="font-semibold">Total</span>
                  </div>
                  <span className="text-white text-xl font-bold">{t.total}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {typologies.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2 h-2 rounded-full transition-all ${
                  i === current ? "bg-white w-6" : "bg-white/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrivadaPortalesTypologies;
