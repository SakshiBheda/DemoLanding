import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const advantages = [
  {
    title: "Quick Access",
    description: "to invoices, orders & records",
  },
  {
    title: "Real-Time Insights",
    description: "at every step.",
  },
  {
    title: "Smart Tracking",
    description: "from dispatch to delivery",
  },
  {
    title: "Instant Support",
    description: "no delays, no hassle",
  },
];

const DigitalAdvantage = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="digital" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
            <span className="text-amber-600">Digital</span> Advantage
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Know your delivery status, payment history, and credit—with our all in one digital platform
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-4 gap-6">
          {advantages.map((adv, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl border border-gray-200 hover:border-amber-400 hover:shadow-lg transition-all duration-300 text-center"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-2 text-amber-600">{adv.title}</h3>
              <p className="text-gray-600">{adv.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DigitalAdvantage;
