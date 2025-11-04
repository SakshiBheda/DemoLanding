import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <img
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80"
              alt="Modern city skyline"
              className="rounded-2xl shadow-2xl"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              About Our Platform
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              We simplify construction procurement by connecting buyers and
              suppliers on a unified digital platform. Our mission is to
              transform the way the construction industry sources materials.
            </p>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              With years of industry expertise and cutting-edge technology, we
              provide a seamless experience that saves time, reduces costs, and
              ensures quality at every step.
            </p>
            <div className="grid grid-cols-2 gap-6 mt-8">
              <div>
                <h3 className="text-3xl font-bold text-primary mb-2">500+</h3>
                <p className="text-muted-foreground">Trusted Suppliers</p>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-primary mb-2">10K+</h3>
                <p className="text-muted-foreground">Projects Completed</p>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-primary mb-2">50+</h3>
                <p className="text-muted-foreground">Cities Covered</p>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-primary mb-2">24/7</h3>
                <p className="text-muted-foreground">Customer Support</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
