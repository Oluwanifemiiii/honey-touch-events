import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import { Camera, X } from "lucide-react";

interface PortfolioItem {
  id: string;
  category: string;
  image?: string;
  video?: string;
  poster?: string;

}

const categories = [
  "All",
  "Weddings",
  "Corporate",
  "Celebrations",
  "Proposals",
];

const portfolioItems: PortfolioItem[] = [
  {
    id: "1",
    category: "Weddings",
    image: "/htewed1.jpeg?q=80&w=800",
  },
  {
    id: "2",
    category: "Proposals",
    image: "/htewed2.jpeg?q=80&w=800",

  },
  {
    id: "3",
    category: "Proposals",
    image: "/htewed3.jpeg?q=80&w=800",

  },
  {
    id: "4",
    category: "Proposals",
    image: "/htewed4.jpeg?q=80&w=800",

  },
  {
    id: "5",
    category: "Proposals",
    image: "/htewed5.jpeg?q=80&w=800",

  },
  {
    id: "6",
    category: "Celebrations",
    image: "/htewed6.jpeg?q=80&w=800",

  },
  {
    id: "7",
    category: "Celebrations",
    image: "/htewed7.jpeg?q=80&w=800",

  },
  {
    id: "8",
    category: "Weddings",
    image: "/htewed8.jpeg?q=80&w=800",

  },
  {
    id: "9",
    category: "Corporate",
    image: "/htecorp1.jpg?q=80&w=800",

  },
  {
    id: "10",
    category: "Weddings",
    video: "/htevid2.mp4",
    poster: "/htewed9.jpeg?q=80&w=800",

  },
  {
    id: "11",
    category: "Weddings",
    image: "/htewed10.jpeg?q=80&w=800",

  },
  {
    id: "12",
    category: "Weddings",
    image: "/htewed11.jpeg?q=80&w=800",

  },
  {
    id: "13",
    category: "Weddings",
    image: "/htewed12.jpeg?q=80&w=800",

  },
  {
    id: "14",
    category: "Proposals",
    image: "/htewed13.jpeg?q=80&w=800",

  },
  {
    id: "15",
    category: "Weddings",
    image: "/htewed14.jpeg?q=80&w=800",

  },
  {
    id: "16",
    category: "Weddings",
    image: "/htewed15.jpeg?q=80&w=800",

  },
  {
    id: "17",
    category: "Weddings",
    image: "/htewed16.jpeg?q=80&w=800",

  },
  {
    id: "18",
    category: "Celebrations",
    image: "/htewed17.jpeg?q=80&w=800",

  },
];

const Portfolio = () => {
  const location = useLocation();
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);

  const filteredItems =
    activeFilter === "All"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeFilter);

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
              Our Work
            </motion.span>
            <motion.h1
              className="font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl text-honey-cream mt-4 leading-tight break-words"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
            >
              The{" "}
              <span className="text-honey-gold italic inline-block">
                Celebration
              </span>{" "}
              Archive
            </motion.h1>

            <motion.p
              className="text-honey-cream/70 text-lg max-w-2xl mx-auto mt-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
            >
              Each moment captured with intention, elegance, and heart.
            </motion.p>
          </div>
        </section>

        {/* Filter */}
        <section className="py-12 bg-honey-cream lg:ml-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-6 py-2 rounded-full border-2 transition-all ${
                  activeFilter === category
                    ? "bg-honey-teal border-honey-teal text-honey-cream"
                    : "border-honey-gold/30 text-honey-teal hover:border-honey-gold hover:bg-honey-gold/10"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </section>

        {/* Gallery */}
        <section className="py-16 bg-honey-cream lg:ml-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item) => (
                <motion.div
                  key={item.id}
                  className="relative aspect-[4/3] overflow-hidden rounded-lg cursor-pointer group"
                  whileHover={{ y: -5 }}
                  onClick={() => setSelectedItem(item)}
                >
                  {item.video ? (
                    <video
                      src={item.video}
                      poster={item.poster}
                      muted
                      loop
                      playsInline
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  ) : (
                    <img
                      src={item.image}
                      alt={item.category}
                      className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
                    />
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-honey-teal/80 to-transparent" />

                  <div className="absolute bottom-0 p-4">
                    <span className="text-honey-gold text-xs uppercase tracking-widest">
                      {item.category}
                    </span>
                  </div>

                  <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-honey-gold flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Camera className="text-honey-teal" size={18} />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedItem && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center bg-honey-teal/90 backdrop-blur-md p-4"
              onClick={() => setSelectedItem(null)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="relative max-w-4xl w-full bg-honey-cream rounded-lg overflow-hidden"
                onClick={(e) => e.stopPropagation()}
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
              >
                <button
                  onClick={() => setSelectedItem(null)}
                  className="absolute top-4 right-4 bg-honey-teal text-honey-cream rounded-full w-10 h-10 flex items-center justify-center z-10"
                >
                  <X size={20} />
                </button>

                <div className="max-h-[80vh] bg-black flex items-center justify-center">
                  {selectedItem.video ? (
                    <video
                      src={selectedItem.video}
                      controls
                      autoPlay
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <img
                      src={selectedItem.image}
                      alt={selectedItem.category}
                      className="max-h-[80vh] w-auto object-contain"
                    />
                  )}
                </div>

                <div className="p-8">
                  <h2 className="font-display text-3xl text-honey-teal mt-2">
                    {selectedItem.category}
                  </h2>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
};

export default Portfolio;
