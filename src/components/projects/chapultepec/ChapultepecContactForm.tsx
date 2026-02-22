import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { getProjectBySlug } from "@/data/projects";
import { useToast } from "@/hooks/use-toast";
import { mockDb } from "@/lib/mockDb";

const ChapultepecContactForm = () => {
  const project = getProjectBySlug("chapultepec");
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
        form_source: "chapultepec",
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
    <section id="contacto" className="py-20 px-6 bg-gray-50">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2
              className="text-3xl md:text-4xl mb-6 font-light"
              style={{ color: "hsl(220, 35%, 30%)" }}
            >
              Contáctanos
            </h2>
            <p className="text-gray-600 mb-8">
              Agenda una cita para conocer nuestros departamentos modelo y obtener información sobre precios y disponibilidad.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: "hsl(220, 35%, 30%)" }}
                >
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Teléfono</p>
                  <a href="tel:+5255916132421" className="font-medium hover:underline" style={{ color: "hsl(220, 35%, 30%)" }}>+52 55 9161 3242</a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: "hsl(220, 35%, 30%)" }}
                >
                  <Mail className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <a href="mailto:probinrealestate@gmail.com" className="font-medium hover:underline" style={{ color: "hsl(220, 35%, 30%)" }}>probinrealestate@gmail.com</a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: "hsl(220, 35%, 30%)" }}
                >
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Ubicación</p>
                  <p className="font-medium" style={{ color: "hsl(220, 35%, 30%)" }}>{project.address}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-2xl shadow-lg"
          >
            <h3
              className="text-xl mb-6 font-medium"
              style={{ color: "hsl(220, 35%, 30%)" }}
            >
              Solicita información
            </h3>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  name="name"
                  placeholder="Nombre"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="border-gray-200 focus:border-[hsl(220,35%,30%)]"
                />
                <Input
                  name="lastName"
                  placeholder="Apellido"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="border-gray-200 focus:border-[hsl(220,35%,30%)]"
                />
              </div>
              <Input
                name="email"
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="border-gray-200 focus:border-[hsl(220,35%,30%)]"
              />
              <Input
                name="phone"
                type="tel"
                placeholder="Teléfono"
                value={formData.phone}
                onChange={handleChange}
                required
                className="border-gray-200 focus:border-[hsl(220,35%,30%)]"
              />
              <Textarea
                name="message"
                placeholder="¿Qué tipo de departamento te interesa?"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                className="border-gray-200 focus:border-[hsl(220,35%,30%)]"
              />
              <Button
                type="submit"
                className="w-full text-white"
                style={{ backgroundColor: "hsl(220, 35%, 30%)" }}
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

export default ChapultepecContactForm;
