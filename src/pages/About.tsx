import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import { Leaf, Heart, Eye, Sparkles, Star } from "lucide-react";
import { Link } from "react-router-dom";

const values = [
  {
    icon: <Heart size={28} />,
    title: "Peace of Mind",
    description: "We handle  the details so our clients can feel calm and  stress-free.",
  },
  {
    icon: <Eye size={28} />,
    title: "Organisation",
    description: "Every plan, timeline, and  detail is carefully structured for seamless execution.",
  },
  {
    icon: <Sparkles size={28} />,
    title: "Sweetness in Service",
    description: "Like honey, our touch is warm, kind and memorable.",
  },
  {
    icon: <Star size={28} />,
    title: "Reliability",
    description: "Clients can trust us to deliver on promise with excellence.",
  },
];

const About = () => {
  const location = useLocation();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 50]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);

  return (
    <div ref={containerRef} className="relative min-h-screen">
      <div className="noise-overlay" />
      <Navigation />

      <main>
        {/* Hero */}
        <section className="relative py-32 lg:py-40 bg-honey-teal overflow-hidden lg:ml-20">
          <div className="absolute inset-0 botanical-bg opacity-10" />
          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 text-center">
            <motion.span
              className="text-honey-gold text-sm tracking-[0.3em] uppercase font-medium"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              Our Story
            </motion.span>
            <motion.h1
              className="font-display text-8xl md:text-8xl text-honey-cream mt-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              About <span className="text-honey-gold italic">Honey Touch</span>
            </motion.h1>
          </div>
        </section>

        {/* Founder Section */}
        <section className="py-24 lg:py-32 bg-honey-cream overflow-hidden lg:ml-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              {/* Image with Ornate Frame */}
              <motion.div
                className="relative"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <motion.div
                  className="relative aspect-[3/4] max-w-md mx-auto"
                  style={{ y: imageY }}
                >
                  {/* Ornate Frame */}
                  <div className="absolute -inset-6 border-4 border-honey-gold/30">
                    <div className="absolute -top-3 -left-3 w-12 h-12 border-t-4 border-l-4 border-honey-gold" />
                    <div className="absolute -top-3 -right-3 w-12 h-12 border-t-4 border-r-4 border-honey-gold" />
                    <div className="absolute -bottom-3 -left-3 w-12 h-12 border-b-4 border-l-4 border-honey-gold" />
                    <div className="absolute -bottom-3 -right-3 w-12 h-12 border-b-4 border-r-4 border-honey-gold" />
                  </div>

                  <img
                    src="/oyinda2.jpeg"
                    alt="Founder"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-honey-teal/40 via-transparent to-transparent" />

                  {/* Floating Botanical */}
                  <motion.div
                    className="absolute -bottom-10 -right-10 text-honey-gold"
                    animate={{ rotate: [0, 10, 0], y: [0, -10, 0] }}
                    transition={{
                      duration: 6,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <Leaf size={80} />
                  </motion.div>
                </motion.div>
              </motion.div>

              {/* Content */}
              <motion.div
                style={{ y: textY }}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <span className="text-honey-gold text-sm tracking-[0.3em] uppercase font-medium">
                  Meet the Founder
                </span>
                <h2 className="font-display text-4xl md:text-5xl text-honey-teal mt-4 mb-6 leading-tight">
                  Where <span className="text-honey-gold italic">Dreams</span>{" "}
                  Take Flight
                </h2>

                <div className="space-y-4 text-muted-foreground mb-8">
                  <p className="leading-relaxed">
                    Honey Touch Events is led by Oyinda Akisanmi. Oyinda has been planning 
                    events for over five years and decided to establish her business in 2018. She 
                    has collaborated with various event planners in the industry and was mentored by 
                    one of the top event planners in the wedding industry.
                  </p>
                  <p className="leading-relaxed">
                    Specializing in event planning and coordinating, Honey Touch Events has four 
                    top focus: Peace of Mind, Organization, Sweetness in Service, and Reliability.
                    From the beginning of the planning phase to the event execution, our goal is 
                    to bring ease, fun, and the sweet touch of honey to every celebration.
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-px h-16 bg-honey-gold/50" />
                  <div>
                    <p className="font-display text-2xl text-honey-teal italic">
                      "Fun fact: Oyinda's favorite part of wedding planning is cake tasting!"
                    </p>
                    
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-24 lg:py-32 bg-honey-teal lg:ml-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-honey-gold text-sm tracking-[0.3em] uppercase font-medium">
                Our Philosophy
              </span>
              <h2 className="font-display text-7xl md:text-7xl text-honey-cream mt-4">
                The <span className="text-honey-gold italic">Values</span> We
                Live By
              </h2>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  className="text-center"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <motion.div
                    className="w-16 h-16 mx-auto mb-6 hexagon bg-honey-touch flex items-center justify-center text-honey-gold"
                    whileHover={{ scale: 1.1, rotate: 30 }}
                  >
                    {value.icon}
                  </motion.div>
                  <h3 className="font-display text-2xl text-honey-cream mb-3">
                    {value.title}
                  </h3>
                  <p className="text-honey-cream/70">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>


        {/* CTA */}
        <section className="py-24 lg:py-32 bg-honey-cream lg:ml-20">
          <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-7xl md:text-7xl text-honey-teal mb-6">
                Ready to Write{" "}
                <span className="text-honey-gold italic">Your Story</span>?
              </h2>
              <p className="text-honey-teal/70 text-lg mb-10">
                Let's create something extraordinary together.
              </p>
              <Link to="/contact">
                <motion.button
                  className="btn-honey"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Start Your Journey
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
