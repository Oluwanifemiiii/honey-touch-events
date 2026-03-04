import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import { Droplet, Blend, Sparkles, Calendar, Check, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

interface ServicePackage {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  icon: React.ReactNode;
  features: string[];
  idealFor: string;
  image: string;
}

const services: ServicePackage[] = [
  {
    id: "honey-drip",
    title: "Honey Drip Package",
    subtitle: "Month of Coordination",
    description: "The Honey Drip package brings all the final details together with precision and care. Beginning 5 weeks before your event, we finalize plans, confirm vendors, create a detailed timeline, and manage the entire event day. From setup to breakdown, we ensure a smooth, beautiful flow with the perfect finishing honey touch.",
    icon: <Droplet size={32} />,
    features: [
      "Begins 5 weeks before event",
      "Finalize all event details",
      "Vendor confirmation & coordination",
      "Detailed timeline creation",
      "Full event day management",
      "Setup to breakdown coordination",
    ],
    idealFor: "Clients who have most details in place and want professional coordination on event day.",
    image: "/honeydrip.jpeg?q=80&w=800",
  },
  {
    id: "honey-blend",
    title: "Honey Blend",
    subtitle: "Partial Planning",
    description: "The Honey Blend package is ideal for clients who have started planning and want expert guidance to refine their vision. We assist with key logistics, vendor recommendations, and design direction to ensure everything aligns seamlessly. This balanced support provides clarity, confidence, and peace of mind throughout the planning process.",
    icon: <Blend size={32} />,
    features: [
      "Expert planning guidance",
      "Vendor recommendations",
      "Design direction & refinement",
      "Logistics coordination",
      "Budget management support",
      "Peace of mind throughout planning",
    ],
    idealFor: "Clients who want hands-on planning with expert support where it matters most.",
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=800",
  },
  {
    id: "honey-touch-signature",
    title: "The Honey Touch Signature",
    subtitle: "Full Planning (For Non-Wedding Events Only)",
    description: "The Honey Touch Signature package offers full-service planning and design tailored entirely to your vision. We manage everything from concept development and budgeting to vendor sourcing, design execution, and event-day coordination. This stress-free experience results in a beautifully curated event delivered with our signature honey-smooth touch.",
    icon: <Sparkles size={32} />,
    features: [
      "Complete concept development",
      "Full budget management",
      "Vendor sourcing & management",
      "Design execution",
      "Event-day coordination",
      "Stress-free planning experience",
    ],
    idealFor: "Clients seeking a high-touch, full-service planning experience.",
    image: "/honeytouch.jpeg?q=80&w=800",
  },
];

const ServiceCard = ({ service, index }: { service: ServicePackage; index: number }) => {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-center ${isEven ? "" : "lg:direction-rtl"}`}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      {/* Image */}
      <motion.div 
        className={`relative aspect-[4/3] overflow-hidden rounded-lg ${isEven ? "" : "lg:order-2"}`}
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.4 }}
      >
        <img 
          src={service.image} 
          alt={service.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-honey-teal/60 via-transparent to-transparent" />
      </motion.div>

      {/* Content */}
      <div className={`${isEven ? "" : "lg:order-1 lg:text-right"}`}>
        <motion.div
          className={`text-honey-gold mb-4 ${isEven ? "" : "lg:flex lg:justify-end"}`}
          whileHover={{ scale: 1.1, rotate: 10 }}
        >
          {service.icon}
        </motion.div>
        
        <h3 className="font-display text-3xl text-honey-teal mb-2">{service.title}</h3>
        {service.subtitle && (
          <p className="text-honey-gold text-sm uppercase tracking-wider mb-4">{service.subtitle}</p>
        )}
        <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>
        
        <ul className={`space-y-3 mb-6 ${isEven ? "" : "lg:flex lg:flex-col lg:items-end"}`}>
          {service.features.map((feature) => (
            <li key={feature} className={`flex items-center gap-3 ${isEven ? "" : "lg:flex-row-reverse"}`}>
              <Check className="text-honey-gold flex-shrink-0" size={18} />
              <span className="text-muted-foreground">{feature}</span>
            </li>
          ))}
        </ul>

        {/* Ideal For Box */}
        <div className={`bg-honey-gold/10 border-2 border-honey-gold/30 rounded-lg p-4 mb-6 ${isEven ? "" : "lg:text-right"}`}>
          <p className="text-sm font-medium text-honey-teal mb-1">Ideal for:</p>
          <p className="text-sm text-muted-foreground">{service.idealFor}</p>
        </div>

        <Link to="/contact">
          <motion.button
            className="btn-honey inline-flex items-center gap-3"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Book This Package
            <ArrowRight size={18} />
          </motion.button>
        </Link>
      </div>
    </motion.div>
  );
};

const Services = () => {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);

  return (
    <div className="relative min-h-screen">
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
              What We Offer
            </motion.span>
            <motion.h1
              className="font-display text-8xl md:text-8xl text-honey-cream mt-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Event <span className="text-honey-gold italic">Packages</span>
            </motion.h1>
            <motion.p
              className="text-honey-cream/70 text-lg max-w-2xl mx-auto mt-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Choose the perfect package to bring your celebration to life with our signature honey-smooth touch.
            </motion.p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-24 lg:py-32 bg-honey-cream lg:ml-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-24">
            {services.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
        </section>

        {/* Comparison Section */}
        <section className="py-24 lg:py-32 bg-white lg:ml-20">
          <div className="max-w-6xl mx-auto px-6 lg:px-12">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-5xl text-honey-teal mb-4">
                Not Sure Which <span className="text-honey-gold italic">Package</span>?
              </h2>
              <p className="text-muted-foreground text-lg">
                Let's discuss your needs and find the perfect fit for your celebration.
              </p>
            </motion.div>

            <motion.div
              className="glass-card rounded-xl p-8 text-center"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-honey-teal mb-6">
                Schedule a complimentary consultation to explore which package aligns best with your vision and needs.
              </p>
              <Link to="/contact">
                <motion.button
                  className="btn-honey inline-flex items-center gap-3"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Calendar size={18} />
                  Book a Consultation
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 lg:py-32 bg-honey-teal lg:ml-20">
          <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-7xl md:text-7xl text-honey-cream mb-6">
                Ready to Start{" "}
                <span className="text-honey-gold italic">Planning</span>?
              </h2>
              <p className="text-honey-cream/70 text-lg mb-10">
                Let's discuss your vision and create something extraordinary together.
              </p>
              <Link to="/contact">
                <motion.button
                  className="btn-honey inline-flex items-center gap-3"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Calendar size={18} />
                  Get Started Today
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

export default Services;