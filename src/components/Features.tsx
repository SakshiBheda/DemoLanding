import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const features = [
  {
    title: "Trusted Brands",
    description: "Partner with top-tier manufacturers and verified suppliers",
    number: "01",
  },
  {
    title: "Quick Delivery",
    description: "Fast and reliable delivery service across the country",
    number: "02",
  },
  {
    title: "Transparent Pricing",
    description: "No hidden costs, clear and competitive pricing",
    number: "03",
  },
  {
    title: "24×7 Support",
    description: "Always here when you need us for any assistance",
    number: "04",
  },
];

const Features = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="features" className="py-24 bg-white relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-amber-100 rounded-full blur-3xl opacity-20 -z-10" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gray-100 rounded-full blur-3xl opacity-20 -z-10" />

      <div className="container mx-auto px-4">
        
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-sm font-bold text-amber-600 tracking-widest uppercase block mb-4"
          >
            Why Choose Us
          </motion.span>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 mt-2 mb-6 leading-tight">
            Experience the<br />
            <span className="text-amber-600">Difference</span>
          </h2>

          <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Our commitment to excellence ensures you get the best materials at competitive prices with unmatched support.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.number}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              whileHover={{ y: -8 }}
              className="group"
            >
              {/* Card */}
              <div className="relative h-full p-8 rounded-xl bg-white border border-gray-200 hover:border-amber-400 hover:shadow-xl transition-all duration-300">
                
                {/* Number Badge - Top Right */}
                <motion.div
                  animate={inView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ delay: index * 0.15 }}
                  className="absolute top-6 right-6"
                >
                  <span className="text-5xl font-black text-gray-100 group-hover:text-amber-100 transition-colors duration-300">
                    {feature.number}
                  </span>
                </motion.div>

                {/* Content */}
                <div className="relative z-10">
                  
                  {/* Accent Line */}
                  <motion.div
                    initial={{ width: 0 }}
                    animate={inView ? { width: "40px" } : { width: 0 }}
                    transition={{ delay: index * 0.15 + 0.2, duration: 0.6 }}
                    className="h-1 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full mb-6"
                  />

                  {/* Title */}
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 group-hover:text-amber-600 transition-colors duration-300">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                    {feature.description}
                  </p>
                </div>

                {/* Bottom Border Accent */}
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-400 to-amber-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-20 text-center"
        >
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto text-base md:text-lg">
            Join thousands of businesses that trust us for their raw material procurement needs.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-bold rounded-lg shadow-lg shadow-amber-500/30 hover:from-amber-600 hover:to-amber-700 transition-all duration-300"
          >
            Get Started Today
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
