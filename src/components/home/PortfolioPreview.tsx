import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Camera } from "lucide-react";

interface PortfolioItem {
  id: string;
  category: string;
  image: string;
  size: "small" | "medium" | "large";
}

const portfolioItems: PortfolioItem[] = [
  {
    id: "1",
    category: "Wedding",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800",
    size: "large",
  },
  {
    id: "2",
    category: "Celebration",
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=800",
    size: "medium",
  },
  {
    id: "3",
    category: "Wedding",
    image: "https://images.unsplash.com/photo-1545232979-8bf68ee9b1af?q=80&w=800",
    size: "small",
  },
  {
    id: "4",
    category: "Corporate",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800",
    size: "medium",
  },
  {
    id: "5",
    category: "Celebration",
    image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=800",
    size: "small",
  },
  {
    id: "6",
    category: "Proposals",
    image: "/htewed5.jpeg?q=80&w=800",
    size: "small",
  },
  {
    id: "7",
    category: "Celebration",
    image: "/htewed3.jpeg?q=80&w=800",
    size: "small",
  },
];

const BentoCard = ({ item, index }: { item: PortfolioItem; index: number }) => {
  const [isHovered, setIsHovered] = useState(false);

  const sizeClasses = {
    small: "col-span-1 row-span-1",
    medium: "col-span-1 lg:col-span-1 row-span-1 lg:row-span-2",
    large: "col-span-1 lg:col-span-2 row-span-1 lg:row-span-2",
  };

  return (
    <motion.div
      className={`relative overflow-hidden rounded-lg ${sizeClasses[item.size]} min-h-[250px] lg:min-h-0`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image */}
      <motion.img
        src={item.image}
        alt={item.category}
        className="absolute inset-0 w-full h-full object-cover"
        animate={{ scale: isHovered ? 1.05 : 1 }}
        transition={{ duration: 0.4 }}
      />

      {/* Overlay */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-t from-honey-teal via-honey-teal/40 to-transparent"
        animate={{ opacity: isHovered ? 0.9 : 0.6 }}
        transition={{ duration: 0.3 }}
      />

      {/* Content */}
      <div className="absolute inset-0 p-6 flex flex-col justify-end">
        <motion.div
          animate={{ y: isHovered ? 0 : 10 }}
          transition={{ duration: 0.3 }}
        >
          <span className="text-honey-gold text-xs tracking-widest uppercase">
            {item.category}
          </span>
        </motion.div>

        {/* Hover Elements */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              className="absolute top-4 right-4"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              transition={{ duration: 0.2 }}
            >
              <div className="w-10 h-10 rounded-full bg-honey-gold flex items-center justify-center">
                <Camera className="text-honey-teal" size={18} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Lifted Shadow Effect */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{
          boxShadow: isHovered 
            ? "0 25px 50px -12px hsl(189 55% 16% / 0.4), 0 -5px 0 0 hsl(40 56% 68% / 0.2)" 
            : "none",
        }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
};

export default function PortfolioPreview() {
  return (
    <section className="relative py-24 lg:py-32 bg-honey-cream overflow-hidden lg:ml-20">
      {/* Subtle texture */}
      <div className="absolute inset-0 opacity-[0.02] bg-[url('data:image/svg+xml,%3Csvg width=%22100%22 height=%22100%22 viewBox=%220 0 100 100%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Ccircle cx=%2250%22 cy=%2250%22 r=%221%22 fill=%22%2312373F%22/%3E%3C/svg%3E')]" />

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
            Our Portfolio
          </span>
          <h2 className="font-display text-6xl md:text-6xl text-honey-teal mt-4">
            The <span className="text-honey-gold italic">Celebration</span>{" "}
            Archive
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Each event tells a story. Browse through our gallery of magical
            moments, where dreams were transformed into unforgettable realities.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 lg:auto-rows-[200px] mb-12">
          {portfolioItems.map((item, index) => (
            <BentoCard key={item.id} item={item} index={index} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <Link to="/portfolio">
            <motion.button
              className="btn-honey inline-flex items-center gap-3"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              View Full Archive
              <ArrowRight size={18} />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
