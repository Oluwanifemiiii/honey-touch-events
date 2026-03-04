import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Leaf } from "lucide-react";

export default function AboutPreview() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const frameRotate = useTransform(scrollYProgress, [0, 1], [-5, 5]);

  return (
    <section
      ref={containerRef}
      className="relative py-24 lg:py-32 bg-honey-teal overflow-hidden lg:ml-20"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 botanical-bg opacity-10" />

      {/* Noise Texture */}
      <div className="absolute inset-0 opacity-5 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22/%3E%3C/svg%3E')]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image with Frame */}
          <motion.div
            className="relative order-2 lg:order-1"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="relative aspect-[3/4] max-w-md mx-auto perspective-1000"
              style={{ rotateY: frameRotate }}
            >
              {/* Ornate Frame */}
              <div className="absolute -inset-4 border-4 border-honey-gold/40 rounded-sm">
                {/* Frame Corners */}
                <div className="absolute -top-2 -left-2 w-8 h-8 border-t-4 border-l-4 border-honey-gold" />
                <div className="absolute -top-2 -right-2 w-8 h-8 border-t-4 border-r-4 border-honey-gold" />
                <div className="absolute -bottom-2 -left-2 w-8 h-8 border-b-4 border-l-4 border-honey-gold" />
                <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-4 border-r-4 border-honey-gold" />
              </div>

              {/* Video Container */}
              <motion.div
                className="relative w-full h-full overflow-hidden rounded-sm"
                style={{ y: imageY }}
              >
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  poster="https://images.unsplash.com/photo-1560439514-4e9645039924?q=80&w=800"
                  className="w-full h-full object-cover"
                >
                  <source src="/htevid.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>

                {/* Branding Overlay: Ensures text remains readable and matches Honey Teal [cite: 21] */}
                <div className="absolute inset-0 bg-gradient-to-t from-honey-teal/60 via-transparent to-transparent" />
              </motion.div>

              {/* Floating Botanical */}
              <motion.div
                className="absolute -bottom-8 -right-8 text-honey-gold"
                animate={{ rotate: [0, 10, 0], y: [0, -10, 0] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Leaf size={60} />
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            className="order-1 lg:order-2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-honey-gold text-sm tracking-[0.3em] uppercase font-medium">
              Our Story
            </span>

            <h2 className="font-display text-4xl md:text-6xl text-honey-cream mt-4 mb-6 leading-tight">
              Crafted with
              <span className="text-honey-gold italic block">
                Passion & Precision
              </span>
            </h2>

            <div className="space-y-4 text-honey-cream/80 mb-8">
              <p className="text-lg leading-relaxed">
                Honey Touch Events was born from a simple belief: that every
                celebration deserves to be as unique and precious as a drop of
                golden honey.
              </p>
              <p className="text-lg leading-relaxed">
                We blend organic artistry with meticulous planning, creating
                experiences that flow seamlessly while leaving lasting
                impressions. Like honey itself, we believe in the beauty of
                natural elegance—smooth, warm, and unforgettable.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mb-10">
              {[
                { number: "50+", label: "Events" },
                { number: "8", label: "Years" },
                { number: "100%", label: "Love" },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="font-display text-3xl lg:text-4xl text-honey-gold">
                    {stat.number}
                  </div>
                  <div className="text-honey-cream/60 text-sm tracking-wider uppercase mt-1">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>

            <Link to="/about">
              <motion.button
                className="btn-outline-teal border-honey-gold/50 text-honey-gold hover:bg-honey-gold hover:text-honey-teal"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="flex items-center gap-3">
                  Meet the Visionary
                  <ArrowRight size={18} />
                </span>
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
