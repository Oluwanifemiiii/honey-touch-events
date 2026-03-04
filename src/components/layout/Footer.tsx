import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Instagram, Facebook, Mail, Phone, MapPin, Leaf } from "lucide-react";

const socialLinks = [
  { icon: Instagram, href: "https://www.instagram.com/honeytouchevents?igsh=MTQxMGY3bGMzN3p4NA%3D%3D&utm_source=qr", label: "Instagram" },
  { icon: Mail, href: "mailto:info@honeytouchevents.com?subject=Business%20Inquiry&body=Hello%20Honey%20Touch%20Events,%0A%0AI%20would%20like%20to%20ask%20about...", label: "Mail" },
];

const footerLinks = [
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Portfolio", path: "/portfolio" },
  { label: "Testimonials", path: "/testimonials" },
  { label: "Contact", path: "/contact" },
];

export default function Footer() {
  return (
    <footer className="relative bg-honey-teal text-honey-cream overflow-hidden">
      {/* Botanical Pattern Overlay */}
      <div className="absolute inset-0 botanical-bg opacity-20" />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-honey-teal to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24 lg:ml-20">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-full flex items-center justify-center shadow-gold">
                <img
                  src="/htelogolight.png"
                  alt="Honey Touch Events Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-display text-2xl text-honey-gold">
                  Honey Touch
                </h3>
                <p className="text-xs tracking-[0.3em] uppercase text-honey-cream/70">
                  Events
                </p>
              </div>
            </div>
            <p className="text-honey-cream/80 max-w-md leading-relaxed mb-6">
              Crafting extraordinary celebrations with the delicate precision of
              nature and the warmth of golden moments. Every event is a
              masterpiece.
            </p>

            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  className="w-12 h-12 hexagon bg-honey-touch flex items-center justify-center hover:bg-honey-gold transition-colors group"
                  whileHover={{ scale: 1.1, rotate: 30 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <social.icon
                    size={20}
                    className="text-honey-cream group-hover:text-honey-teal transition-colors"
                  />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="font-display text-xl text-honey-gold mb-6">
              Explore
            </h4>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-honey-cream/70 hover:text-honey-gold transition-colors honey-underline inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="font-display text-xl text-honey-gold mb-6">
              Get in Touch
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="https://www.instagram.com/honeytouchevents"
                  className="flex items-center gap-3 text-honey-cream/70 hover:text-honey-gold transition-colors"
                >
                  <Instagram size={18} className="text-honey-gold flex-shrink-0" />
                  <span className="text-sm">@honeytouchevents</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@honeytouchevents.com"
                  className="flex items-center gap-3 text-honey-cream/70 hover:text-honey-gold transition-colors"
                >
                  <Mail size={18} className="text-honey-gold flex-shrink-0" />
                  <span className="text-sm">info@honeytouchevents.com</span>
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="relative h-px w-full mb-8">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-honey-gold/50 to-transparent" />
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-honey-cream/50 text-sm text-center md:text-left">
            © {new Date().getFullYear()} Honey Touch Events. Made by Oluwanifemi.
          </p>

          {/* Decorative Element */}
          <motion.div
            className="flex items-center gap-2 text-honey-gold/50"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <Leaf size={16} />
            <span className="text-xs tracking-widest uppercase">
              Where Dreams Bloom
            </span>
            <Leaf size={16} className="rotate-180" />
          </motion.div>
        </div>
      </div>

      {/* Floating Botanical Elements */}
      <motion.div
        className="absolute top-10 right-10 text-honey-gold/10"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      >
        <Leaf size={120} />
      </motion.div>
      <motion.div
        className="absolute bottom-20 left-[30%] text-honey-gold/5"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        <Leaf size={80} />
      </motion.div>
    </footer>
  );
}