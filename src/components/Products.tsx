import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";

const categories = [
  {
    name: "Cement",
    image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=500&q=80",
    description: "Premium quality cement from trusted brands",
  },
  {
    name: "Steel",
    image: "https://images.unsplash.com/photo-1565611561-0e02eda8e635?auto=format&fit=crop&w=500&q=80",
    description: "High-grade steel for all construction needs",
  },
  {
    name: "Tiles",
    image: "https://images.unsplash.com/photo-1615971677499-5467cbab01c0?auto=format&fit=crop&w=500&q=80",
    description: "Wide range of designer tiles for every space",
  },
  {
    name: "Paints",
    image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=500&q=80",
    description: "Premium paints for lasting beauty",
  },
];

const Products = () => {
  const [ref, inView] = useInView({
    triggerOnce: false,
    threshold: 0.1,
  });

  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [isHovering, setIsHovering] = useState(false);
  const [scrollX, setScrollX] = useState(0);

  // Continuous auto-scroll effect - VERY SLOW
  useEffect(() => {
    if (!inView || isHovering) return;

    const interval = setInterval(() => {
      setScrollX((prev) => prev + 1); // Update state to trigger animation
    }, 100);

    return () => clearInterval(interval);
  }, [inView, isHovering]);

  // Calculate scroll position for infinite loop
  const cardWidth = 288 + 24; // w-72 (288px) + gap (24px)
  const totalWidth = cardWidth * categories.length;
  const translateX = -(scrollX % totalWidth);

  return (
    <section id="products" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <span className="text-sm font-bold text-amber-600 tracking-widest uppercase">
            Our Categories
          </span>
          
          <h2 className="text-5xl md:text-6xl font-black text-gray-900 mt-4 mb-6">
            Shop by Category
          </h2>
          
          <p className="text-lg text-gray-600 max-w-3xl leading-relaxed">
            From Steel to Tiles, Cement to Chemicals — everything you need on one platform.
          </p>
        </motion.div>

        {/* Auto-Scrolling Cards Container */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
          className="relative overflow-hidden"
        >
          {/* Mask for smooth edges */}
          <div className="absolute inset-0 pointer-events-none z-10">
            <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-white to-transparent" />
            <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-white to-transparent" />
          </div>

          {/* Infinite scrolling container */}
          <motion.div
            animate={{
              x: translateX,
            }}
            transition={{
              type: "linear",
              duration: 0.5,
            }}
            className="flex gap-6"
          >
            {/* Triple categories for perfect infinite loop */}
            {[...categories, ...categories, ...categories].map((category, index) => (
              <motion.div
                key={`${category.name}-${index}`}
                onMouseEnter={() => {
                  setHoveredIndex(index % categories.length);
                  setIsHovering(true);
                }}
                onMouseLeave={() => {
                  setHoveredIndex(null);
                  setIsHovering(false);
                }}
                className="flex-shrink-0 w-72 group cursor-pointer"
              >
                <div className="relative h-80 rounded-lg overflow-hidden bg-gray-300 border border-gray-300 transition-all duration-300 hover:border-amber-400 hover:shadow-2xl">
                  
                  {/* Image */}
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />

                  {/* Dark Overlay - Much darker for text visibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/20" />

                  {/* Content */}
                  <div className="absolute inset-0 p-6 flex flex-col justify-between">
                    {/* Top - View Products Label */}
                    <motion.div
                      animate={hoveredIndex === (index % categories.length) ? { y: 0, opacity: 1 } : { y: 10, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="inline-block bg-white/20 backdrop-blur-md px-3 py-1 rounded-lg text-white text-xs font-bold border border-white/30">
                        View Products
                      </div>
                    </motion.div>

                    {/* Bottom - Title and Description */}
                    <motion.div
                      animate={hoveredIndex === (index % categories.length) ? { y: 0 } : { y: 5 }}
                      transition={{ duration: 0.3 }}
                    >
                      <h3 className="text-3xl font-black text-white mb-2">
                        {category.name}
                      </h3>
                      
                      <p className="text-white/90 text-sm mb-4 line-clamp-2">
                        {category.description}
                      </p>

                      {/* Divider Line */}
                      <motion.div
                        initial={{ width: 0 }}
                        animate={hoveredIndex === (index % categories.length) ? { width: "40px" } : { width: 0 }}
                        transition={{ duration: 0.4 }}
                        className="h-1 bg-amber-400 mb-3 rounded-full"
                      />

                      {/* Link */}
                      <motion.div
                        animate={hoveredIndex === (index % categories.length) ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                        transition={{ duration: 0.3 }}
                        className="flex items-center gap-2 text-amber-400 text-sm font-bold uppercase tracking-wide"
                      >
                        Explore
                        <ArrowRight size={16} />
                      </motion.div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll Indicator Dots */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="flex gap-2 mt-8 justify-center"
        >
          {categories.map((_, index) => (
            <motion.div
              key={index}
              animate={{
                width: Math.floor((scrollX / cardWidth) % categories.length) === index ? 32 : 8,
                backgroundColor: Math.floor((scrollX / cardWidth) % categories.length) === index ? "#f59e0b" : "#e5e7eb",
              }}
              transition={{ duration: 0.2 }}
              className="h-2 rounded-full"
            />
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <button className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-bold rounded-lg shadow-lg shadow-amber-500/30 hover:from-amber-600 hover:to-amber-700 transition-all duration-300 hover:scale-105">
            Browse All Categories
            <ArrowRight size={20} />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Products;
