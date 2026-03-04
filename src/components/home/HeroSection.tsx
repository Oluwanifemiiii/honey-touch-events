import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const FloatingLeaf = ({ delay = 0, x = 0, y = 0, size = 40 }: { delay?: number; x?: number; y?: number; size?: number }) => (
  <motion.svg
    width={size}
    height={size}
    viewBox="0 0 40 40"
    className="absolute text-honey-gold/30"
    style={{ left: `${x}%`, top: `${y}%` }}
    initial={{ opacity: 0, scale: 0, rotate: -45 }}
    animate={{ 
      opacity: [0.2, 0.5, 0.2],
      scale: 1,
      rotate: [0, 10, -10, 0],
      y: [0, -15, 0],
    }}
    transition={{ 
      duration: 6,
      delay,
      repeat: Infinity,
      ease: "easeInOut"
    }}
  >
    <path
      d="M20 5C20 5 25 15 25 25C25 30 22 35 20 35C18 35 15 30 15 25C15 15 20 5 20 5Z"
      fill="currentColor"
    />
    <path
      d="M20 10V30"
      stroke="currentColor"
      strokeWidth="0.5"
      fill="none"
    />
  </motion.svg>
);

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const diagonalRotate = useTransform(scrollYProgress, [0, 1], [0, 5]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5], [0.3, 0.6]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen overflow-hidden bg-honey-teal"
    >
      {/* Diagonal Split Background */}
      <div className="absolute inset-0">
        {/* Left Teal Side */}
        <div className="absolute inset-0 bg-gradient-teal" />

        {/* Right Image Side with Diagonal Cut */}
        <motion.div
          className="absolute inset-0"
          style={{
            clipPath: "polygon(45% 0, 100% 0, 100% 100%, 35% 100%)",
            scale: imageScale,
          }}
        >
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070')] bg-cover bg-center" />
          <motion.div
            className="absolute inset-0 bg-honey-teal"
            style={{ opacity: overlayOpacity }}
          />

          {/* Flowing Honey Border */}
          <motion.div
            className="absolute inset-y-0 left-0 w-8"
            style={{
              background:
                "linear-gradient(180deg, hsl(40 56% 68% / 0.8) 0%, hsl(43 72% 65% / 0.6) 50%, hsl(40 56% 68% / 0.8) 100%)",
              filter: "blur(2px)",
            }}
            animate={{
              backgroundPosition: ["0% 0%", "0% 100%"],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </motion.div>
      </div>

      {/* Floating Botanicals */}
      <FloatingLeaf x={15} y={20} delay={0} size={50} />
      <FloatingLeaf x={25} y={60} delay={1} size={35} />
      <FloatingLeaf x={10} y={80} delay={2} size={45} />
      <FloatingLeaf x={70} y={15} delay={0.5} size={40} />
      <FloatingLeaf x={85} y={70} delay={1.5} size={55} />

      {/* Golden Particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-honey-gold"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1.5, 0],
            y: [0, -50],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            delay: Math.random() * 5,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />
      ))}

      {/* Content */}
      <div className="relative z-10 min-h-screen flex items-center lg:ml-20">
        <div className="w-full max-w-7xl mx-auto px-6 lg:px-12 py-20 lg:py-0">
          <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-full flex items-center justify-center shadow-gold">
                <img
                  src="/htelogolight.png"
                  alt="Honey Touch Events Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-display text-4xl text-honey-gold">
                  Honey Touch
                </h3>
                <p className="text-xs tracking-[0.3em] uppercase text-honey-cream/70">
                  Events
                </p>
              </div>
            </div>
          <motion.div className="max-w-2xl" style={{ y: textY }}>
            {/* Main Headline */}
            <motion.h1
              className="font-display text-5xl md:text-7xl text-honey-cream leading-tight"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              Where Every
              <span className="block text-honey-gold italic">Moment</span>
              Becomes Magic
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              className="text-honey-cream/80 text-lg md:text-xl leading-relaxed mb-10 max-w-lg"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              Curating extraordinary celebrations with the delicate precision of
              nature and the warmth of liquid gold. Your vision, our artistry.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
            >
              <Link to="/contact">
                <motion.button
                  className="btn-honey flex items-center gap-3"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Begin Your Journey
                  <ArrowRight size={18} />
                </motion.button>
              </Link>
              <Link to="/portfolio">
                <motion.button
                  className="btn-outline-teal border-honey-cream/30 text-honey-cream hover:bg-honey-cream hover:text-honey-teal"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  View Our Work
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <span className="text-honey-cream/50 text-xs tracking-widest uppercase">
            Scroll
          </span>
          <motion.div
            className="w-6 h-10 rounded-full border-2 border-honey-cream/30 flex items-start justify-center p-2"
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <motion.div
              className="w-1.5 h-1.5 rounded-full bg-honey-gold"
              animate={{ y: [0, 12, 0], opacity: [1, 0.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Diagonal Rotation Effect on Scroll */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ rotateZ: diagonalRotate }}
      />
    </section>
  );
}
