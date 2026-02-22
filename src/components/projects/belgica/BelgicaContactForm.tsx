import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { mockDb } from "@/lib/mockDb";

const BelgicaContactForm = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    lastName: "",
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
        form_source: "belgica",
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
    <section id="contacto" className="py-12 md:py-20 px-4 md:px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl text-center mb-4 tracking-wider font-light text-gray-800"
          style={{ fontFamily: "'Josefin Sans', sans-serif" }}
        >
          CONTÁCTANOS
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-gray-600 text-center mb-12 max-w-2xl mx-auto"
        >
          ¿Interesado en Bélgica 1122? Déjanos tus datos y un asesor se pondrá en contacto contigo.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            <div className="flex items-start gap-4">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: "hsl(25, 85%, 52%)" }}
              >
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="font-medium text-gray-800 mb-1">Ubicación</h4>
                <p className="text-gray-600">Bélgica 1122, Portales, Benito Juárez, CDMX</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: "hsl(25, 85%, 52%)" }}
              >
                <Phone className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="font-medium text-gray-800 mb-1">Teléfono</h4>
                <a href="tel:+5255916132421" className="text-gray-600 hover:text-gray-800 transition-colors">+52 55 9161 3242</a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: "hsl(25, 85%, 52%)" }}
              >
                <Mail className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="font-medium text-gray-800 mb-1">Email</h4>
                <a href="mailto:probinrealestate@gmail.com" className="text-gray-600 hover:text-gray-800 transition-colors">probinrealestate@gmail.com</a>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
            onSubmit={handleSubmit}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                name="name"
                placeholder="Nombre"
                value={formData.name}
                onChange={handleChange}
                required
                className="border-gray-300 focus:border-[hsl(25,85%,52%)] focus:ring-[hsl(25,85%,52%)]"
              />
              <Input
                name="lastName"
                placeholder="Apellido"
                value={formData.lastName}
                onChange={handleChange}
                className="border-gray-300 focus:border-[hsl(25,85%,52%)] focus:ring-[hsl(25,85%,52%)]"
              />
            </div>
            <Input
              name="email"
              type="email"
              placeholder="Correo electrónico"
              value={formData.email}
              onChange={handleChange}
              required
              className="border-gray-300 focus:border-[hsl(25,85%,52%)] focus:ring-[hsl(25,85%,52%)]"
            />
            <Input
              name="phone"
              type="tel"
              placeholder="Teléfono"
              value={formData.phone}
              onChange={handleChange}
              required
              className="border-gray-300 focus:border-[hsl(25,85%,52%)] focus:ring-[hsl(25,85%,52%)]"
            />
            <Textarea
              name="message"
              placeholder="Mensaje"
              value={formData.message}
              onChange={handleChange}
              rows={4}
              className="border-gray-300 focus:border-[hsl(25,85%,52%)] focus:ring-[hsl(25,85%,52%)]"
            />
            <Button
              type="submit"
              className="w-full text-white font-light tracking-wider"
              style={{ backgroundColor: "hsl(25, 85%, 52%)" }}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Enviando..." : (
                <>
                  <Send className="mr-2 w-4 h-4" />
                  Enviar Mensaje
                </>
              )}
            </Button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default BelgicaContactForm;
