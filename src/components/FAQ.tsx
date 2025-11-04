import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What are glazed vitrified tiles (GVT)?",
    answer: "Glazed vitrified tiles are ceramic tiles with a glass-like coating that makes them highly resistant to stains and water. They are durable, non-porous, and perfect for both walls and floors.",
  },
  {
    question: "Where are GVT tiles commonly used?",
    answer: "GVT tiles are commonly used in kitchens, bathrooms, living rooms, and commercial spaces due to their durability and easy maintenance.",
  },
  {
    question: "What are ceramic tiles and where are they used?",
    answer: "Ceramic tiles are made from clay and hardened by heat. They are used in kitchens, bathrooms, floors, and walls for their aesthetic appeal and durability.",
  },
  {
    question: "Are ceramic tiles suitable for bathroom walls?",
    answer: "Yes, ceramic tiles are excellent for bathroom walls. They are water-resistant, easy to clean, and come in various designs to enhance bathroom aesthetics.",
  },
  {
    question: "What sizes are available in ceramic tiles?",
    answer: "Ceramic tiles come in various sizes ranging from small mosaics (100x100mm) to large format tiles (600x1200mm) and more.",
  },
  {
    question: "Are ceramic tiles anti-skid?",
    answer: "Many ceramic tiles have anti-skid properties, especially those designed for bathrooms and kitchens. Check the product specifications for slip resistance ratings.",
  },
  {
    question: "Are digitally printed ceramic tiles available?",
    answer: "Yes, digitally printed ceramic tiles offer unlimited design possibilities and are widely available at competitive prices.",
  },
  {
    question: "Can ceramic tiles be used on floors?",
    answer: "Absolutely. Ceramic tiles are perfect for floors in homes, offices, and commercial spaces due to their durability and easy maintenance.",
  },
  {
    question: "Are these tiles easy to maintain?",
    answer: "Yes, ceramic tiles are very easy to maintain. Simply sweep and mop regularly with mild soap and water.",
  },
  {
    question: "Why buy ceramic tiles from Birla Pivot?",
    answer: "We offer premium quality tiles from trusted brands at competitive prices with transparent pricing, fast delivery, and 24/7 customer support.",
  },
];

const FAQ = () => {
  const [expandedIndex, setExpandedIndex] = useState(0);
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-bold text-amber-600 tracking-widest uppercase">
            Common Questions
          </span>
          
          <h2 className="text-5xl md:text-6xl font-black text-gray-900 mt-4 mb-6">
            Frequently Asked
            <br />
            <span className="text-amber-600">Questions</span>
          </h2>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Find answers to common questions about our products and services
          </p>
        </motion.div>

        {/* FAQ Grid */}
        <div className="grid md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: Math.min(index * 0.05, 0.3), duration: 0.5 }}
            >
              <motion.button
                layout
                onClick={() =>
                  setExpandedIndex(expandedIndex === index ? null : index)
                }
                className={`w-full text-left p-6 rounded-lg border transition-all duration-300 ${
                  expandedIndex === index
                    ? "border-amber-400 bg-amber-50 shadow-lg"
                    : "border-gray-200 bg-white hover:border-amber-300"
                }`}
              >
                {/* Question */}
                <motion.div 
                  layout
                  className="flex items-start justify-between gap-4"
                >
                  <h3 className={`text-lg font-bold leading-tight ${
                    expandedIndex === index ? "text-amber-600" : "text-gray-900"
                  }`}>
                    {faq.question}
                  </h3>
                  <motion.div
                    layout
                    animate={{
                      rotate: expandedIndex === index ? 180 : 0,
                    }}
                    transition={{ duration: 0.3, type: "spring", stiffness: 200 }}
                    className="flex-shrink-0 mt-0.5"
                  >
                    <ChevronDown
                      size={20}
                      className={expandedIndex === index ? "text-amber-600" : "text-gray-400"}
                    />
                  </motion.div>
                </motion.div>

                {/* Answer - Smooth Animation */}
                <AnimatePresence mode="wait">
                  {expandedIndex === index && (
                    <motion.div
                      layout
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ 
                        duration: 0.4,
                        ease: "easeInOut"
                      }}
                      className="mt-4 pt-4 border-t border-amber-200 overflow-hidden"
                    >
                      <p className="text-gray-600 leading-relaxed text-sm">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-600 mb-6">
            Didn't find your answer?
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-bold rounded-lg shadow-lg shadow-amber-500/30 hover:from-amber-600 hover:to-amber-700 transition-all duration-300"
          >
            Contact Support
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
