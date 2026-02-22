import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { mockDb } from "@/lib/mockDb";

import logo from "@/assets/logo.png";
import pitchHeroDesktop from "@/assets/pitch/pitch-hero-desktop.jpg";
import pitchHeroTablet from "@/assets/pitch/pitch-hero-tablet.jpg";
import pitchHeroMobile from "@/assets/pitch/pitch-hero-mobile.jpg";

const Login = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const { error } = await mockDb.signIn();

      if (error) {
        toast({
          variant: "destructive",
          title: "Error al iniciar sesión",
          description: error?.message || "Error desconocido",
        });
      } else {
        toast({
          title: "¡Bienvenido a la Demo!",
          description: "Has iniciado sesión correctamente.",
        });
        navigate("/dashboard");
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Ocurrió un error inesperado.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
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

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-md px-4"
      >
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8 text-center">
          {/* Logo */}
          <div className="mb-8">
            <img src={logo} alt="Probin" className="h-12 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-foreground">
              Demo Interactiva
            </h1>
            <p className="text-muted-foreground mt-2">
              Explora todas las funcionalidades del sistema
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <Button
              type="submit"
              size="lg"
              className="w-full h-14 text-lg hover:scale-[1.02] transition-transform shadow-lg shadow-primary/25"
              disabled={isLoading}
            >
              {isLoading ? "Ingresando..." : "Ingresar a la Demo"}
            </Button>
          </form>
        </div>

        <p className="text-center text-white/70 text-sm mt-6 drop-shadow">
          © {new Date().getFullYear()} Probin. Demo Version.
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
