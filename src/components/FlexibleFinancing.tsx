import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ArrowRight } from "lucide-react";

const financingOptions = [
  {
    title: "Tailored Financing",
    description: "for your needs",
  },
  {
    title: "Collateral-Free Credit",
    description: "for easy access to funds",
  },
  {
    title: "Easy Approval Process",
    description: "with reduced waiting time",
  },
  {
    title: "Competitive Rates",
    description: "to reduce borrowing costs",
  },
];

const FlexibleFinancing = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="financing" className="py-24 bg-amber-50">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
            <span className="text-amber-600">Flexible</span> Financing
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Hassle-free credit solutions designed for your material requirements- fast, fair, and affordable
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {financingOptions.map((option, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl border-2 border-amber-200 hover:border-amber-500 hover:shadow-lg transition-all duration-300 text-center"
            >
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <div className="text-2xl font-bold text-amber-600">{index + 1}</div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{option.title}</h3>
              <p className="text-gray-600">{option.description}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="text-center"
        >
          <button className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold rounded-full shadow-lg shadow-amber-500/50 transition-all duration-300 hover:scale-105">
            Explore Financing
            <ArrowRight size={20} />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default FlexibleFinancing;
