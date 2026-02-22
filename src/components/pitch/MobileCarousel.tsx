import { motion, AnimatePresence } from "framer-motion";
import { ReactNode } from "react";

interface MobileCarouselProps {
  items: ReactNode[];
  activeIndex: number;
  onDotClick: (index: number) => void;
  dotColor?: string;
  className?: string;
}

const MobileCarousel = ({
  items,
  activeIndex,
  onDotClick,
  dotColor = "hsl(217 91% 60%)",
  className = "",
}: MobileCarouselProps) => {
  return (
    <div className={className}>
      {/* Carousel Content */}
      <div className="relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            {items[activeIndex]}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dots Navigation */}
      <div className="flex justify-center gap-2 mt-6">
        {items.map((_, index) => (
          <button
            key={index}
            onClick={() => onDotClick(index)}
            className="w-2.5 h-2.5 rounded-full transition-all duration-300"
            style={{
              backgroundColor: index === activeIndex ? dotColor : `${dotColor}40`,
              transform: index === activeIndex ? "scale(1.3)" : "scale(1)",
            }}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default MobileCarousel;
