import { motion } from "framer-motion";
import { Quote } from "lucide-react";

interface TestimonialCardProps {
  quote: string;
  author: string;
  index: number;
}

const TestimonialCard = ({ quote, author, index }: TestimonialCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.5 }}
      className="bg-card rounded-xl p-8 shadow-card card-hover"
    >
      <Quote className="w-10 h-10 text-primary/30 mb-4" />
      <p className="text-foreground leading-relaxed mb-6 italic">
        "{quote}"
      </p>
      <p className="font-semibold text-primary">— {author}</p>
    </motion.div>
  );
};

export default TestimonialCard;
