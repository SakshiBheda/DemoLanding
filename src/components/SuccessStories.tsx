import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const stories = [
  {
    name: "Narayan Pangarwal",
    role: "CFO",
    company: "iTech Pvt. Ltd., Pan-India",
    testimonial: "Professional Experience with Birla Pivot has been a seamless experience. One of the most reliable platforms.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Summit Founder",
    role: "Founder",
    company: "Nirman Gat Construction, Pan-India",
    testimonial: "Reliable partners, competitive pricing and seamless experience. A strong move by a trusted vendor-manager.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Shashi Nambiar",
    role: "CEO",
    company: "Mantri Constructions, Mumbai",
    testimonial: "Birla Pivot gives us the confidence to tackle major procurement challenges efficiently.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
  },
];

const SuccessStories = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [scrollPos, setScrollPos] = useState(0);

  const scroll = (direction) => {
    setScrollPos(direction === "left" ? scrollPos - 400 : scrollPos + 400);
  };

  return (
    <section id="stories" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">
            <span className="text-amber-600">Success</span> Stories
          </h2>
        </motion.div>

        {/* Carousel */}
        <div className="relative">
          <motion.div
            animate={{ x: scrollPos }}
            transition={{ type: "spring", stiffness: 100 }}
            className="flex gap-6"
          >
            {stories.map((story, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: index * 0.1 }}
                className="flex-shrink-0 w-96"
              >
                <div className="bg-white border border-gray-200 p-8 rounded-2xl shadow-lg hover:shadow-xl hover:border-amber-400 transition-all duration-300">
                  {/* Quote */}
                  <p className="text-gray-600 mb-6 italic leading-relaxed text-sm">
                    "{story.testimonial}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-4 pt-6 border-t border-amber-100">
                    <img
                      src={story.image}
                      alt={story.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-amber-400"
                    />
                    <div>
                      <div className="font-bold text-gray-900">{story.name}</div>
                      <div className="text-xs text-amber-600 font-semibold">{story.role}</div>
                      <div className="text-xs text-gray-600">{story.company}</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Navigation */}
          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 bg-amber-500 p-3 rounded-full shadow-lg hover:shadow-xl hover:bg-amber-600 transition-all"
          >
            <ChevronLeft size={24} className="text-white" />
          </button>
          <button
            onClick={() => scroll("right")}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 bg-amber-500 p-3 rounded-full shadow-lg hover:shadow-xl hover:bg-amber-600 transition-all"
          >
            <ChevronRight size={24} className="text-white" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default SuccessStories;
