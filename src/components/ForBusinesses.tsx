import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const businesses = [
  {
    title: "Infrastructure Developers",
    description: "High-quality materials for large to small projects",
  },
  {
    title: "EPC Firms",
    description: "End-to-end material sourcing for large-scale construction",
  },
  {
    title: "Real Estate Developers",
    description: "Full range of building materials from foundation to finish",
  },
  {
    title: "MEP Contractors",
    description: "Reliable sourcing for electrical, plumbing, and interior works",
  },
];

const ForBusinesses = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [scrollPos, setScrollPos] = useState(0);

  const scroll = (direction) => {
    setScrollPos(direction === "left" ? scrollPos - 300 : scrollPos + 300);
  };

  return (
    <section id="businesses" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">
            For Businesses
            <br />
            <span className="text-amber-600">Large And Small</span>
          </h2>
        </motion.div>

        {/* Carousel */}
        <div className="relative">
          <motion.div
            animate={{ x: scrollPos }}
            transition={{ type: "spring", stiffness: 100 }}
            className="flex gap-6"
          >
            {businesses.map((business, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: index * 0.1 }}
                className="flex-shrink-0 w-80"
              >
                <div className="bg-gradient-to-br from-gray-700 to-gray-800 text-white p-8 rounded-2xl shadow-lg hover:shadow-xl hover:border-2 hover:border-amber-400 transition-all duration-300">
                  <h3 className="text-2xl font-bold mb-4 text-amber-300">{business.title}</h3>
                  <p className="text-white/90 leading-relaxed">{business.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Navigation Arrows */}
          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 bg-amber-500 p-3 rounded-full shadow-lg hover:shadow-xl hover:bg-amber-600 transition-all duration-300 hover:scale-110"
          >
            <ChevronLeft size={24} className="text-white" />
          </button>
          <button
            onClick={() => scroll("right")}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 bg-amber-500 p-3 rounded-full shadow-lg hover:shadow-xl hover:bg-amber-600 transition-all duration-300 hover:scale-110"
          >
            <ChevronRight size={24} className="text-white" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ForBusinesses;
