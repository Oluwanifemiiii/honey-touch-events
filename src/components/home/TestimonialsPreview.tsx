import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { Quote, ArrowRight } from "lucide-react";

interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  image: string;
}

const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Sarah & Michael",
    role: "Wedding, 2024",
    quote: "They didn't just plan our wedding—they crafted a fairytale we'll cherish forever.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200",
  },
  {
    id: "2",
    name: "Elena Rodriguez",
    role: "Corporate Gala",
    quote: "Impeccable attention to detail. Our executives were thoroughly impressed.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200",
  },
  {
    id: "3",
    name: "The Johnsons",
    role: "Anniversary Celebration",
    quote: "Pure magic. Every moment was thoughtfully designed and flawlessly executed.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200",
  },
];

const TestimonialCard = ({ testimonial, index }: { testimonial: Testimonial; index: number }) => {
  const speed = 15 + index * 5; 

  return (
    <motion.div
      className="glass-card rounded-xl p-8 w-full max-w-sm mx-auto"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.2, duration: 0.6 }}
      animate={{
        y: [0, -20, 0],
      }}
      style={{
        animationDuration: `${speed}s`,
      }}
      whileHover={{ 
        scale: 1.02,
        boxShadow: "0 20px 40px -10px hsl(40 56% 68% / 0.2)",
      }}
    >
      {/* Wax Seal */}
      <motion.div
        className="w-12 h-12 rounded-full bg-gradient-honey flex items-center justify-center shadow-gold mb-6"
        whileHover={{ rotate: 15 }}
      >
        <Quote className="text-honey-teal" size={20} />
      </motion.div>

      {/* Quote */}
      <blockquote className="font-display text-xl text-honey-teal leading-relaxed mb-6 italic">
        "{testimonial.quote}"
      </blockquote>

      {/* Author */}
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-honey-gold/30">
          <img
            src={testimonial.image}
            alt={testimonial.name}
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <div className="font-medium text-honey-teal">{testimonial.name}</div>
          <div className="text-sm text-muted-foreground">{testimonial.role}</div>
        </div>
      </div>
    </motion.div>
  );
};

export default function TestimonialsPreview() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const bgGradientPosition = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      ref={containerRef}
      className="relative py-24 lg:py-32 overflow-hidden lg:ml-20"
      style={{
        background:
          "linear-gradient(135deg, hsl(189, 55%, 16%) 0%, hsl(162, 35%, 23%) 50%, hsl(189, 55%, 16%) 100%)",
        backgroundSize: "200% 200%",
      }}
    >
      {/* Animated Gradient Background */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at 30% ${bgGradientPosition}, hsl(40 56% 68% / 0.15) 0%, transparent 50%)`,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-honey-gold text-sm tracking-[0.3em] uppercase font-medium">
            Testimonials
          </span>
          <h2 className="font-display text-8xl md:text-8xl text-honey-cream mt-4">
            Voices in <span className="text-honey-gold italic">Honey</span>
          </h2>
          <p className="text-honey-cream/70 mt-4 max-w-2xl mx-auto">
            Hear from the couples and clients whose dreams we've had the honor
            of bringing to life.
          </p>
        </motion.div>

        {/* Testimonial Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.id}
              testimonial={testimonial}
              index={index}
            />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <Link to="/testimonials">
            <motion.button
              className="btn-outline-teal border-honey-gold/50 text-honey-gold hover:bg-honey-gold hover:text-honey-teal inline-flex items-center gap-3"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Read More Stories
              <ArrowRight size={18} />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}