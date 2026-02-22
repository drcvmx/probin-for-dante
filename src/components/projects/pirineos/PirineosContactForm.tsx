import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { getProjectBySlug } from "@/data/projects";
import { useToast } from "@/hooks/use-toast";
import { mockDb } from "@/lib/mockDb";

const PirineosContactForm = () => {
  const project = getProjectBySlug("pirineos");
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!project) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { error } = await mockDb.createLead({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        message: formData.message,
        form_source: "pirineos",
      } as any);

      if (error) throw error;

      toast({
        title: "¡Mensaje enviado!",
        description: "Nos pondremos en contacto contigo pronto.",
      });

      setFormData({ name: "", lastName: "", email: "", phone: "", message: "" });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "No se pudo enviar el mensaje. Intenta de nuevo.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section id="contacto" className="py-20 bg-black">
      <div className="container mx-auto px-4 md:px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-white text-center mb-12"
        >
          Solicita <span className="text-lime-400">Información</span>
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold text-white mb-4">Contáctanos</h3>
              <p className="text-white/60">
                Nuestros asesores están listos para ayudarte a encontrar tu departamento ideal.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-lime-500/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-lime-400" />
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">Ubicación</h4>
                  <p className="text-white/60 text-sm">{project.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-lime-500/10 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-lime-400" />
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">Teléfono</h4>
                  <a href="tel:+5255916132421" className="text-lime-400 hover:text-lime-300 transition-colors">
                    +52 55 9161 3242
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-lime-500/10 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-lime-400" />
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">Email</h4>
                  <a href="mailto:probinrealestate@gmail.com" className="text-lime-400 hover:text-lime-300 transition-colors">
                    probinrealestate@gmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* Price Badge */}
            <div className="bg-lime-500/10 border border-lime-500/30 rounded-xl p-6">
              <p className="text-white/60 text-sm mb-2">Precios desde</p>
              <p className="text-3xl font-bold text-lime-400">{project.priceFrom}</p>
              <p className="text-white/60 text-sm mt-1">De 75 m² hasta 91 m²</p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form
              className="bg-zinc-900 border border-lime-500/20 rounded-2xl p-8 space-y-6"
              onSubmit={handleSubmit}
            >
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-white/70 text-sm mb-2">Nombre</label>
                  <Input
                    name="name"
                    type="text"
                    placeholder="Tu nombre"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="bg-black border-lime-500/30 text-white placeholder:text-white/40 focus:border-lime-500"
                  />
                </div>
                <div>
                  <label className="block text-white/70 text-sm mb-2">Apellido</label>
                  <Input
                    name="lastName"
                    type="text"
                    placeholder="Tu apellido"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="bg-black border-lime-500/30 text-white placeholder:text-white/40 focus:border-lime-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-white/70 text-sm mb-2">Email</label>
                <Input
                  name="email"
                  type="email"
                  placeholder="tu@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="bg-black border-lime-500/30 text-white placeholder:text-white/40 focus:border-lime-500"
                />
              </div>

              <div>
                <label className="block text-white/70 text-sm mb-2">Teléfono</label>
                <Input
                  name="phone"
                  type="tel"
                  placeholder="+52 55 1234 5678"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="bg-black border-lime-500/30 text-white placeholder:text-white/40 focus:border-lime-500"
                />
              </div>

              <div>
                <label className="block text-white/70 text-sm mb-2">Mensaje</label>
                <Textarea
                  name="message"
                  placeholder="Me interesa conocer más sobre el proyecto..."
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="bg-black border-lime-500/30 text-white placeholder:text-white/40 focus:border-lime-500 resize-none"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-lime-500 hover:bg-lime-600 text-black font-bold py-6"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Enviando..." : (
                  <>
                    <Send className="mr-2 w-4 h-4" />
                    Enviar Solicitud
                  </>
                )}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PirineosContactForm;
