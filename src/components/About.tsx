import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const About = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const stats = [
    { number: "500+", label: "Trusted Suppliers" },
    { number: "10K+", label: "Projects Completed" },
    { number: "50+", label: "Cities Covered" },
    { number: "24/7", label: "Support" },
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-16"
        >
          <span className="text-sm font-bold text-amber-600 tracking-widest uppercase">
            About Us
          </span>
          
          <h2 className="text-5xl md:text-6xl font-black text-gray-900 mt-4 mb-8 leading-tight">
            Simplified Raw Material<br />
            <span className="text-amber-600">Procurement</span>
          </h2>

          <p className="text-lg text-gray-600 leading-relaxed mb-6">
            Birla Pivot was born to address an urgent need in India's business landscape: simplified raw material procurement for businesses that drive the nation's growth engine.
          </p>

          <p className="text-lg text-gray-600 leading-relaxed">
            Backed by the Aditya Birla Group, our tech-enabled platform combined with decades of industry experience aims to make procurement efficient, transparent, and trustworthy.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-black text-amber-600 mb-2">
                {stat.number}
              </div>
              <div className="text-sm md:text-base text-gray-600 font-semibold">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-16 pt-16 border-t border-gray-200 text-center"
        >
          <p className="text-gray-600 text-lg">
            Join thousands of businesses transforming their procurement
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
