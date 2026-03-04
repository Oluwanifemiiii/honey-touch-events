import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Calendar, Sparkles } from "lucide-react";

export default function CTASection() {
  return (
    <section className="relative py-24 lg:py-32 bg-honey-cream overflow-hidden lg:ml-20">
      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-12 text-center">
        {/* Floating Elements */}
        <motion.div
          className="absolute top-10 left-10 text-honey-gold/20"
          animate={{ rotate: 360, y: [0, -20, 0] }}
          transition={{
            rotate: { duration: 30, repeat: Infinity, ease: "linear" },
            y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
          }}
        >
          <Sparkles size={60} />
        </motion.div>
        <motion.div
          className="absolute bottom-10 right-10 text-honey-gold/20"
          animate={{ rotate: -360, y: [0, 20, 0] }}
          transition={{
            rotate: { duration: 25, repeat: Infinity, ease: "linear" },
            y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
          }}
        >
          <Sparkles size={40} />
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-honey-gold text-sm tracking-[0.3em] uppercase font-medium">
            Ready to Begin?
          </span>

          <h2 className="font-display text-6xl md:text-7xl text-honey-teal mt-4 mb-6 leading-tight">
            Let's Create
            <span className="text-honey-gold italic block">
              Something Magical
            </span>
          </h2>

          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-10">
            We are on your side. From the large details of your 
            dream venue to the small details of the petals on 
            your bouquet, we are committed to bringing your 
            dream wedding to life. 
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <motion.button
                className="btn-honey inline-flex items-center gap-3 w-full sm:w-auto justify-center"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Calendar size={18} />
                Book a Consultation
              </motion.button>
            </Link>
            <Link to="/services">
              <motion.button
                className="btn-outline-teal w-full sm:w-auto"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Explore Services
              </motion.button>
            </Link>
          </div>
        </motion.div>

        {/* Decorative Line */}
        <motion.div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-20 bg-gradient-to-b from-honey-gold to-transparent"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
        />
      </div>
    </section>
  );
}