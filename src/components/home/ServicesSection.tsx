import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { Heart, Crown, Cake, Calendar, Sparkles, ArrowRight } from "lucide-react";

interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  image: string;
}

const services: Service[] = [
  {
    id: "weddings",
    title: "Weddings",
    description: "Timeless ceremonies crafted with love and precision",
    icon: <Heart size={28} />,
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800",
  },
  {
    id: "corporate",
    title: "Corporate",
    description: "Sophisticated events that elevate your brand",
    icon: <Crown size={28} />,
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800",
  },
  {
    id: "celebrations",
    title: "Celebrations",
    description: "Milestones transformed into unforgettable moments",
    icon: <Cake size={28} />,
    image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=800",
  }
];

// Hexagon component
const Hexagon = ({ 
  service, 
  index, 
  isHovered, 
  isCenter,
  onHover,
}: { 
  service: Service; 
  index: number; 
  isHovered: boolean;
  isCenter: boolean;
  onHover: (id: string | null) => void;
}) => {

  return (
    <motion.div
      className={`relative cursor-pointer 
        ${isCenter 
          ? "w-40 h-[184px] md:w-[200px] md:h-[230px]" 
          : "w-32 h-[147px] md:w-[160px] md:h-[184px]"
        }`}
      initial={{ opacity: 0, scale: 0 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      onMouseEnter={() => onHover(service.id)}
      onMouseLeave={() => onHover(null)}
      whileHover={{ scale: 1.1, zIndex: 10 }}
    >
      <div 
        className="absolute inset-0 overflow-hidden hexagon"
        style={{
          boxShadow: isHovered 
            ? "0 20px 50px -10px hsl(40 56% 68% / 0.4)" 
            : "0 10px 30px -10px hsl(189 55% 16% / 0.2)",
        }}
      >
        {/* Background Image */}
        <motion.div
          className="absolute inset-0"
          animate={{ scale: isHovered ? 1.1 : 1 }}
          transition={{ duration: 0.4 }}
        >
          <img 
            src={service.image} 
            alt={service.title}
            className="w-full h-full object-cover"
          />
          <div
            className={`absolute inset-0 transition-opacity duration-300 ${
              isHovered ? "bg-honey-teal/60" : "bg-honey-teal/80"
            }`}
          />
        </motion.div>

        {/* Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
          <motion.div
            className="text-honey-gold mb-2"
            animate={{ 
              scale: isHovered ? 1.2 : 1,
              rotate: isHovered ? 360 : 0,
            }}
            transition={{ duration: 0.5 }}
          >
            {service.icon}
          </motion.div>

          <h3 className="font-display text-honey-cream text-lg font-medium mb-1">
            {service.title}
          </h3>

          <AnimatePresence>
            {isHovered && (
              <motion.p
                className="text-honey-cream/70 text-xs leading-tight"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
              >
                {service.description}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};


export default function ServicesSection() {
  const [hoveredService, setHoveredService] = useState<string | null>(null);

  return (
    <section className="relative py-24 lg:py-32 bg-honey-cream overflow-hidden lg:ml-20">
      {/* Animated Hexagon Pattern Background */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="hexagons"
              width="50"
              height="43.4"
              patternUnits="userSpaceOnUse"
              patternTransform="scale(2)"
            >
              <polygon
                points="25,0 50,14.4 50,43.4 25,57.8 0,43.4 0,14.4"
                fill="none"
                stroke="hsl(162 35% 23%)"
                strokeWidth="0.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hexagons)" />
        </svg>
      </div>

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
            Our Expertise
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-honey-teal mt-4">
            The <span className="text-honey-gold italic">Honeycomb</span> of
            Services
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Each hexagon represents a specialty, interconnected like nature's
            perfect geometry. Together, they form the complete Honey Touch
            experience.
          </p>
        </motion.div>

        {/* Honeycomb Grid */}
        <div className="flex flex-wrap justify-center items-center gap-4 mb-16">
          {/* Row 1 */}
          <div className="flex flex-col md:flex-row gap-6 md:gap-4 justify-center items-center">
            <Hexagon
              service={services[1]}
              index={0}
              isHovered={hoveredService === services[1].id}
              isCenter={false}
              onHover={setHoveredService}
            />
            <Hexagon
              service={services[0]}
              index={1}
              isHovered={hoveredService === services[0].id}
              isCenter={true}
              onHover={setHoveredService}
            />
            <Hexagon
              service={services[2]}
              index={2}
              isHovered={hoveredService === services[2].id}
              isCenter={false}
              onHover={setHoveredService}
            />
          </div>
        </div>

        {/* CTA */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <Link to="/services">
            <motion.button
              className="btn-honey inline-flex items-center gap-3"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Explore All Services
              <ArrowRight size={18} />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
