import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import { Quote, Star } from "lucide-react";

interface Testimonial {
  id: string;
  name: string;
  quote: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Mary, Past Bride",
    quote: "Working with Oyinda was an exceptional experience from beginning to end. Her professionalism, attention to detail, and ability to execute every aspect of our wedding flawlessly truly exceeded our expectations. She remained calm, organized, and committed throughout the entire process, ensuring everything came together beautifully. Beyond her expertise, Oyinda’s warmth and genuine care stood out she not only planned our wedding with excellence but also became a trusted friend along the way. I highly recommend her to anyone seeking a wedding or event planner who delivers both quality and heart.",
    rating: 5,
  },
  {
    id: "2",
    name: "Funmi, Past  Bride",
    quote: "Oyinda and her team are absolutely fantastic! I had the privilege of working with Oyinda as my day-off coordinator for my Nigerian traditional wedding. Hiring her was an excellent decision. She ensured that we adhered to our budget, acted as the intermediary for our vendors, and maintained professionalism with our guests. As we all know, wedding stress can be overwhelming. However, Oyinda handled every unexpected situation with remarkable precision and meticulous attention to detail. She made sure that we could enjoy our special day as the bride and groom. Oyinda’s collaboration with my type-A personality was seamless. I essentially took over her role, and she kindly reminded me that I had hired her to alleviate my stress, not exacerbate it.",
    rating: 5,
  },
  {
    id: "3",
    name: "Timi, Past Birthday Client",
    quote: "Working with Oyinda was an absolute dream! She planned my 25th birthday disco party and brought my vision to life so effortlessly. From helping me shape the concept to recommending amazing vendors and handling on-site coordination from start to finish, every detail was perfectly executed. I was able to truly enjoy my night without stress because she had everything under control. If you’re looking for a planner who is organized, creative, and genuinely cares about your experience, she’s the one!",
    rating: 5,
  },
  {
    id: "4",
    name: "David & Juliette, Past Bride and Groom",
    quote: "Planning a destination wedding seemed overwhelming until we found Honey Touch. They handled every detail with grace and professionalism, allowing us to truly enjoy our day. The sunset ceremony they designed was absolutely breathtaking. They understood our vision from the very first conversation and made it even better than we imagined.",
    rating: 5,
  },
  {
    id: "5",
    name: "Amanda Chen, Past Birthday Client",
    quote: "I wanted something unique for my daughter's milestone birthday, and Honey Touch exceeded every expectation. The enchanted forest theme they created was absolutely magical. My daughter felt like a princess, and her friends are still sharing photos on social media. They turned my daughter's sweet sixteen into a dream come true.",
    rating: 5,
  },
];

// Alternating section layouts
const TestimonialSectionLeft = ({ testimonial, index }: { testimonial: Testimonial; index: number }) => (
  <section className="py-20 lg:py-28 bg-honey-cream lg:ml-20 relative overflow-hidden">
    <div className="absolute top-0 right-0 w-1/2 h-full opacity-5">
      <div className="absolute inset-0 botanical-bg" />
    </div>
    <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-12">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        {/* Decorative Quote Mark */}
        <Quote className="text-honey-gold/30 mb-6" size={60} />

        {/* Rating */}
        <div className="flex gap-1 mb-6">
          {[...Array(testimonial.rating)].map((_, i) => (
            <Star key={i} className="text-honey-gold fill-honey-gold" size={20} />
          ))}
        </div>

        {/* Quote */}
        <blockquote className="font-display text-2xl lg:text-3xl text-honey-teal leading-relaxed italic mb-8">
          "{testimonial.quote}"
        </blockquote>

        {/* Author */}
        <div className="flex items-center gap-4">
          <div className="h-px flex-1 bg-gradient-to-r from-honey-gold/50 to-transparent max-w-[100px]" />
          <div>
            <div className="font-display text-xl text-honey-teal">{testimonial.name}</div>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

const TestimonialSectionRight = ({ testimonial, index }: { testimonial: Testimonial; index: number }) => (
  <section className="py-20 lg:py-28 bg-gradient-teal lg:ml-20 relative overflow-hidden">
    <div className="absolute inset-0 opacity-10">
      <div className="absolute inset-0 botanical-bg" />
    </div>
    {/* Floating decorative elements */}
    <motion.div
      className="absolute top-20 left-10 w-32 h-32 rounded-full bg-honey-gold/5 blur-2xl"
      animate={{ y: [0, 20, 0], opacity: [0.3, 0.5, 0.3] }}
      transition={{ duration: 8, repeat: Infinity }}
    />
    <motion.div
      className="absolute bottom-20 right-10 w-40 h-40 rounded-full bg-honey-gold/5 blur-3xl"
      animate={{ y: [0, -20, 0], opacity: [0.2, 0.4, 0.2] }}
      transition={{ duration: 10, repeat: Infinity }}
    />
    
    <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-12 text-right">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        {/* Large decorative quote mark */}
        <Quote className="text-honey-gold/20 mb-6 ml-auto" size={60} />

        {/* Quote */}
        <blockquote className="font-display text-2xl lg:text-3xl text-honey-cream leading-relaxed italic mb-8">
          "{testimonial.quote}"
        </blockquote>

        {/* Rating */}
        <div className="flex gap-1 mb-6 justify-end">
          {[...Array(testimonial.rating)].map((_, i) => (
            <Star key={i} className="text-honey-gold fill-honey-gold" size={20} />
          ))}
        </div>

        {/* Author */}
        <div className="flex items-center gap-4 justify-end">
          <div>
            <div className="font-display text-xl text-honey-cream">{testimonial.name}</div>
          </div>
          <div className="h-px flex-1 bg-gradient-to-l from-honey-gold/50 to-transparent max-w-[100px]" />
        </div>
      </motion.div>
    </div>
  </section>
);

const TestimonialSectionCentered = ({ testimonial, index }: { testimonial: Testimonial; index: number }) => (
  <section className="py-24 lg:py-32 bg-honey-cream lg:ml-20 relative overflow-hidden">
    <div className="absolute inset-0">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(var(--honey-gold)/0.08)_0%,transparent_70%)]" />
    </div>
    
    <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-12 text-center">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        {/* Large quote mark */}
        <Quote className="text-honey-gold/30 mx-auto mb-8" size={80} />

        {/* Quote */}
        <blockquote className="font-display text-2xl lg:text-4xl text-honey-teal leading-relaxed italic mb-10">
          "{testimonial.quote}"
        </blockquote>

        {/* Decorative line */}
        <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-honey-gold to-transparent mx-auto mb-8" />

        {/* Author */}
        <div className="flex flex-col items-center gap-2">
          <div className="font-display text-xl text-honey-teal">{testimonial.name}</div>
          {/* Rating */}
          <div className="flex gap-1 mt-2">
            {[...Array(testimonial.rating)].map((_, i) => (
              <Star key={i} className="text-honey-gold fill-honey-gold" size={18} />
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

const Testimonials = () => {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);

  // Function to render alternating layouts
  const renderTestimonial = (testimonial: Testimonial, index: number) => {
    const layoutIndex = index % 3;
    switch (layoutIndex) {
      case 0:
        return <TestimonialSectionLeft key={testimonial.id} testimonial={testimonial} index={index} />;
      case 1:
        return <TestimonialSectionRight key={testimonial.id} testimonial={testimonial} index={index} />;
      case 2:
        return <TestimonialSectionCentered key={testimonial.id} testimonial={testimonial} index={index} />;
      default:
        return <TestimonialSectionLeft key={testimonial.id} testimonial={testimonial} index={index} />;
    }
  };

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
            >
              Client Stories
            </motion.span>
            <motion.h1
              className="text-display-large text-honey-cream mt-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              Voices in <span className="text-honey-gold italic">Honey</span>
            </motion.h1>
            <motion.p
              className="text-honey-cream/70 text-lg max-w-2xl mx-auto mt-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              Hear from the couples and clients whose celebrations we've had the honor of bringing to life.
            </motion.p>
          </div>
        </section>

        {/* Testimonial Sections */}
        {testimonials.map((testimonial, index) => renderTestimonial(testimonial, index))}

        {/* Stats */}
        <section className="py-24 bg-honey-teal lg:ml-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { number: "50+", label: "Events Planned" },
                { number: "100%", label: "Happy Clients" },
                { number: "8+", label: "Years Experience" },
                { number: "50+", label: "Venues Partnered" },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="font-display text-4xl lg:text-5xl text-honey-cream">
                    {stat.number}
                  </div>
                  <div className="text-honey-cream/60 mt-2">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Testimonials;
