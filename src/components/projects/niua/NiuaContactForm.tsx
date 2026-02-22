import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Phone, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { projects } from "@/data/projects";
import { useToast } from "@/hooks/use-toast";
import { mockDb } from "@/lib/mockDb";

const niuaProject = projects.find(p => p.id === "niua")!;

const NiuaContactForm = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { error } = await mockDb.createLead({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        message: formData.message,
        form_source: "niua",
      } as any);

      if (error) throw error;

      toast({
        title: "¡Mensaje enviado!",
        description: "Nos pondremos en contacto contigo pronto.",
      });

      setFormData({ name: "", email: "", phone: "", message: "" });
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
    <section
      id="contacto"
      className="section-padding"
      style={{ backgroundColor: `hsl(${niuaProject.theme.primary})` }}
    >
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-white space-y-8"
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                ¿Te interesa {niuaProject.name}?
              </h2>
              <p className="text-white/80 text-lg">
                Déjanos tus datos y un asesor se pondrá en contacto contigo para agendar una visita
              </p>
            </div>

            <div className="space-y-4">
              <a
                href="tel:+5255916132421"
                className="flex items-center gap-4 text-white/80 hover:text-white transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                  <Phone size={22} />
                </div>
                <div>
                  <p className="text-sm text-white/60">Teléfono</p>
                  <p className="font-medium">+52 55 9161 3242</p>
                </div>
              </a>

              <a
                href="mailto:probinrealestate@gmail.com"
                className="flex items-center gap-4 text-white/80 hover:text-white transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                  <Mail size={22} />
                </div>
                <div>
                  <p className="text-sm text-white/60">Email</p>
                  <p className="font-medium">probinrealestate@gmail.com</p>
                </div>
              </a>

              <div className="flex items-center gap-4 text-white/80">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                  <MapPin size={22} />
                </div>
                <div>
                  <p className="text-sm text-white/60">Ubicación</p>
                  <p className="font-medium">{niuaProject.location}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl p-6 md:p-8 shadow-card"
            >
              <h3
                className="text-xl font-bold mb-6"
                style={{ color: `hsl(${niuaProject.theme.accent})` }}
              >
                Solicitar información
              </h3>

              <div className="space-y-4">
                <div>
                  <Input
                    name="name"
                    placeholder="Nombre completo"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="border-muted"
                  />
                </div>

                <div>
                  <Input
                    name="email"
                    type="email"
                    placeholder="Correo electrónico"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="border-muted"
                  />
                </div>

                <div>
                  <Input
                    name="phone"
                    type="tel"
                    placeholder="Teléfono"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="border-muted"
                  />
                </div>

                <div>
                  <Textarea
                    name="message"
                    placeholder="¿En qué podemos ayudarte?"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="border-muted resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full text-white"
                  disabled={isSubmitting}
                  style={{
                    backgroundColor: `hsl(${niuaProject.theme.primary})`,
                  }}
                >
                  {isSubmitting ? (
                    "Enviando..."
                  ) : (
                    <>
                      <Send className="mr-2" size={18} />
                      Enviar mensaje
                    </>
                  )}
                </Button>
              </div>

              <p className="text-xs text-muted-foreground text-center mt-4">
                Al enviar este formulario aceptas nuestra política de privacidad
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default NiuaContactForm;
