import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MessageCircle, Send, Phone, Mail } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { mockDb } from "@/lib/mockDb";

const CTASection = () => {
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
        form_source: "home",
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
    <section id="cta" className="section-padding bg-primary">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Left Column - Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-primary-foreground space-y-6"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
              ¡ASESÓRATE CON NOSOTROS!
            </h2>
            <p className="text-primary-foreground/80 text-base md:text-lg">
              Déjanos tus datos y un asesor especializado se pondrá en contacto contigo
            </p>

            <div className="space-y-4 pt-4">
              <a
                href="tel:+5255916132421"
                className="flex items-center gap-4 text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-primary-foreground/10 flex items-center justify-center flex-shrink-0">
                  <Phone size={22} />
                </div>
                <div>
                  <p className="text-sm text-primary-foreground/60">Teléfono</p>
                  <p className="font-medium">+52 55 9161 3242</p>
                </div>
              </a>

              <a
                href="mailto:probinrealestate@gmail.com"
                className="flex items-center gap-4 text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-primary-foreground/10 flex items-center justify-center flex-shrink-0">
                  <Mail size={22} />
                </div>
                <div>
                  <p className="text-sm text-primary-foreground/60">Email</p>
                  <p className="font-medium">probinrealestate@gmail.com</p>
                </div>
              </a>

              <Button
                variant="ctaWhatsapp"
                size="lg"
                className="w-full sm:w-auto text-base md:text-lg mt-4"
                onClick={() => window.open("https://wa.me/5255916132421", "_blank")}
              >
                <MessageCircle className="mr-2 w-5 h-5" />
                Chatea con un agente
              </Button>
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
              className="bg-background rounded-2xl p-6 md:p-8 shadow-card"
            >
              <h3 className="text-xl font-bold mb-6 text-foreground">
                Solicitar información
              </h3>

              <div className="space-y-4">
                <Input
                  name="name"
                  placeholder="Nombre completo"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="border-muted"
                />

                <Input
                  name="email"
                  type="email"
                  placeholder="Correo electrónico"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="border-muted"
                />

                <Input
                  name="phone"
                  type="tel"
                  placeholder="Teléfono"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="border-muted"
                />

                <Textarea
                  name="message"
                  placeholder="¿En qué podemos ayudarte?"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="border-muted resize-none"
                />

                <Button
                  type="submit"
                  size="lg"
                  className="w-full"
                  disabled={isSubmitting}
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

export default CTASection;
