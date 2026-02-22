import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { projects } from "@/data/projects";
import { useToast } from "@/hooks/use-toast";
import { mockDb } from "@/lib/mockDb";

const project = projects.find(p => p.id === "unico-privee")!;

const UnicoPriveeContactForm = () => {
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
        form_source: "unico-privee",
      } as any);

      if (error) throw error;

      toast({
        title: "¡Mensaje enviado!",
        description: "Nos pondremos en contacto pronto.",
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
      className="py-12 md:py-20"
      style={{ backgroundColor: `hsl(${project.theme.primary} / 0.03)` }}
    >
      <div className="container-custom px-6 md:px-8">
        <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <h2
                className="text-4xl font-light mb-4"
                style={{ color: `hsl(${project.theme.primary})` }}
              >
                ¿Te interesa <span className="italic">ÚNICO PRIVÉE</span>?
              </h2>
              <p className="text-gray-600">
                Déjanos tus datos y un asesor se pondrá en contacto contigo para brindarte más información.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: `hsl(${project.theme.primary})` }}
                >
                  <Phone size={20} style={{ color: `hsl(${project.theme.accent})` }} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Teléfono</p>
                  <a
                    href="tel:+5255916132421"
                    className="font-medium hover:underline"
                    style={{ color: `hsl(${project.theme.primary})` }}
                  >
                    +52 55 9161 3242
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: `hsl(${project.theme.primary})` }}
                >
                  <Mail size={20} style={{ color: `hsl(${project.theme.accent})` }} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <a
                    href="mailto:probinrealestate@gmail.com"
                    className="font-medium hover:underline"
                    style={{ color: `hsl(${project.theme.primary})` }}
                  >
                    probinrealestate@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: `hsl(${project.theme.primary})` }}
                >
                  <MapPin size={20} style={{ color: `hsl(${project.theme.accent})` }} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Ubicación</p>
                  <p
                    className="font-medium"
                    style={{ color: `hsl(${project.theme.primary})` }}
                  >
                    {project.address}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-4">
                <Input
                  name="name"
                  placeholder="Nombre completo"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="border-gray-300 focus:border-gray-500"
                />
                <Input
                  name="email"
                  type="email"
                  placeholder="Correo electrónico"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="border-gray-300 focus:border-gray-500"
                />
                <Input
                  name="phone"
                  type="tel"
                  placeholder="Teléfono"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="border-gray-300 focus:border-gray-500"
                />
                <Textarea
                  name="message"
                  placeholder="Cuéntanos qué te interesa saber..."
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="border-gray-300 focus:border-gray-500"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={isSubmitting}
                style={{
                  backgroundColor: `hsl(${project.theme.primary})`,
                  color: `hsl(${project.theme.accent})`,
                }}
              >
                {isSubmitting ? "Enviando..." : (
                  <>
                    <Send className="mr-2" size={18} />
                    Enviar Mensaje
                  </>
                )}
              </Button>

              <p className="text-xs text-gray-500 text-center">
                Al enviar este formulario, aceptas nuestros términos y condiciones de privacidad.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default UnicoPriveeContactForm;
