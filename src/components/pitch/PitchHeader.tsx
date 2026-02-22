import { motion, useScroll, useTransform } from "framer-motion";
import logo from "@/assets/logo.png";

const PitchHeader = () => {
  const { scrollYProgress } = useScroll();
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border"
    >
      <div className="container-custom py-4 px-6 flex items-center justify-between">
        <img src={logo} alt="PROBIN Real Estate" className="h-8" />
        <div className="flex items-center gap-4">
          <span className="text-xs text-muted-foreground font-medium tracking-widest uppercase">
            Onboarding 2026
          </span>
          <div className="hidden sm:flex items-center gap-2 text-xs text-muted-foreground">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Documento Interno
          </div>
        </div>
      </div>
      
      {/* Progress bar */}
      <motion.div
        className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-primary to-primary/60"
        style={{ width: progressWidth }}
      />
    </motion.header>
  );
};

export default PitchHeader;
