import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { Leaf, Home, User, Briefcase, Camera, MessageCircle, Calendar, Instagram, Menu, X } from "lucide-react";

interface NavItem {
  path: string;
  label: string;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  { path: "/", label: "Home", icon: <Home size={20} /> },
  { path: "/about", label: "About", icon: <User size={20} /> },
  { path: "/services", label: "Services", icon: <Briefcase size={20} /> },
  { path: "/portfolio", label: "Portfolio", icon: <Camera size={20} /> },
  { path: "/testimonials", label: "Voices", icon: <MessageCircle size={20} /> },
  { path: "/contact", label: "Contact", icon: <Calendar size={20} /> },
];

const BotanicalIcon = ({ isActive, isHovered }: { isActive: boolean; isHovered: boolean }) => (
  <motion.div
    className="absolute -right-6 top-1/2 -translate-y-1/2"
    initial={{ scale: 0, rotate: -45 }}
    animate={{
      scale: isActive || isHovered ? 1 : 0,
      rotate: isActive || isHovered ? 0 : -45,
    }}
    transition={{ duration: 0.3, ease: "easeOut" }}
  >
    <Leaf className="text-honey-gold" size={14} />
  </motion.div>
);

const HoneyDrip = ({ isActive }: { isActive: boolean }) => (
  <AnimatePresence>
    {isActive && (
      <motion.div
        className="absolute left-1/2 -translate-x-1/2 top-full w-0.5 bg-gradient-to-b from-honey-gold to-transparent"
        initial={{ height: 0 }}
        animate={{ height: 30 }}
        exit={{ height: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      />
    )}
  </AnimatePresence>
);

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <>
      {/* Desktop Vertical Navigation */}
      <motion.nav
        className="fixed left-0 top-0 h-full z-50 hidden lg:flex flex-col items-center py-8 w-20"
        initial={{ x: -100 }}
        animate={{ x: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* Logo */}
        <Link to="/" className="mb-12">
          <motion.div
            className="w-16 h-16 rounded-full flex items-center justify-center overflow-hidden shadow-gold" 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <img
              src="/htelogolight.png"
              alt="Honey Touch Events Logo"
              className="w-full h-full object-contain"
            />
          </motion.div>
        </Link>

        {/* Glass Background */}
        <div className="absolute inset-0 glass-teal -z-10" />

        {/* Nav Items */}
        <div className="flex flex-col items-center gap-6 flex-1 justify-center">
          {navItems.map((item, index) => {
            const isActive = location.pathname === item.path;
            const isHovered = hoveredItem === item.path;

            return (
              <motion.div
                key={item.path}
                className="relative"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  to={item.path}
                  className="relative block p-3 group"
                  onMouseEnter={() => setHoveredItem(item.path)}
                  onMouseLeave={() => setHoveredItem(null)}
                >
                  <motion.div
                    className={`relative z-10 transition-colors duration-300 ${
                      isActive
                        ? "text-honey-gold"
                        : "text-honey-cream hover:text-honey-gold"
                    }`}
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {item.icon}
                  </motion.div>

                  {/* Active/Hover Background */}
                  <AnimatePresence>
                    {(isActive || isHovered) && (
                      <motion.div
                        className="absolute inset-0 bg-honey-teal-light rounded-lg -z-0"
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      />
                    )}
                  </AnimatePresence>

                  {/* Label Tooltip */}
                  <AnimatePresence>
                    {isHovered && (
                      <motion.span
                        className="absolute left-full ml-4 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-honey-gold text-honey-teal text-xs font-medium tracking-wider uppercase whitespace-nowrap rounded"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{ duration: 0.2 }}
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>

                  <BotanicalIcon isActive={isActive} isHovered={isHovered} />
                </Link>
                <HoneyDrip isActive={isActive} />
              </motion.div>
            );
          })}
        </div>

        {/* Decorative botanical element */}
        <motion.div
          className="mt-auto"
          animate={{ rotate: [0, 5, 0, -5, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        >
          <Leaf className="text-honey-gold/50" size={24} />
        </motion.div>
      </motion.nav>

      {/* Mobile Navigation */}
      <div className="md:hidden">
        {/* Mobile Header */}
        <div className="fixed top-0 left-0 right-0 z-50 bg-honey-teal/95 backdrop-blur-sm border-b border-honey-gold/20">
          <div className="flex items-center justify-between px-6 py-4">
            <Link to="/" className="flex items-center">
              <img
                src="/htelogolight.png"
                alt="Honey Touch Events"
                className="h-10 w-auto"
              />
            </Link>
            <motion.button
              onClick={() => setIsOpen(!isOpen)}
              className="text-honey-cream p-2"
              whileTap={{ scale: 0.9 }}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              className="fixed inset-0 z-40 bg-honey-teal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Botanical Background Pattern */}
              <div className="absolute inset-0 botanical-bg opacity-5" />

              {/* Content Container */}
              <div className="relative h-full flex flex-col items-center justify-center px-6">
                {/* Logo */}
                <motion.div
                  className="mb-12"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring" }}
                >
                  <Link
                    to="/"
                    onClick={() => setIsOpen(false)}
                  >
                    <img
                      src="/htelogolight.png"
                      alt="Honey Touch Events Logo"
                      className="w-full h-full object-contain" // Ensures the logo fits perfectly
                    />
                  </Link>
                </motion.div>

                {/* Navigation Items */}
                <nav className="w-full max-w-sm space-y-2">
                  {navItems.map((item, index) => {
                    const isActive = location.pathname === item.path;

                    return (
                      <motion.div
                        key={item.path}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 * index }}
                      >
                        <Link
                          to={item.path}
                          onClick={() => setIsOpen(false)}
                          className={`flex items-center gap-4 px-6 py-4 rounded-lg transition-all ${
                            isActive
                              ? "bg-honey-gold/20 text-honey-gold border-2 border-honey-gold"
                              : "text-honey-cream hover:bg-honey-gold/10 border-2 border-transparent"
                          }`}
                        >
                          <span
                            className={
                              isActive
                                ? "text-honey-gold"
                                : "text-honey-gold/60"
                            }
                          >
                            {item.icon}
                          </span>
                          <span className="font-medium text-lg">
                            {item.label}
                          </span>
                        </Link>
                      </motion.div>
                    );
                  })}
                </nav>

                {/* Book Consultation Button */}
                <motion.div
                  className="mt-12"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <Link to="/contact" onClick={() => setIsOpen(false)}>
                    <button className="btn-honey">Book Consultation</button>
                  </Link>
                </motion.div>

                {/* Social Media Links (Optional) */}
                <motion.div
                  className="mt-8 flex gap-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                >
                  {/* Add your social media icons here */}
                  <a
                    href="https://instagram.com/honeytouchevents"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-honey-gold/60 hover:text-honey-gold transition-colors"
                  >
                    <Instagram size={20} />
                  </a>
                  {/* Add more social icons as needed */}
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}