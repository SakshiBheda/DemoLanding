import { motion } from "framer-motion";
import { Facebook, Twitter, Linkedin, Instagram, ArrowRight } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "Products", href: "#products" },
    { name: "About Us", href: "#about" },
    { name: "FAQ", href: "#faq" },
  ];

  const socialLinks = [
    { icon: Facebook, label: "Facebook" },
    { icon: Twitter, label: "Twitter" },
    { icon: Linkedin, label: "LinkedIn" },
    { icon: Instagram, label: "Instagram" },
  ];

  return (
    <footer className="bg-white border-t border-gray-200">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-black bg-gradient-to-r from-amber-500 to-amber-600 bg-clip-text text-transparent mb-4">
              BuildPivot
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Your trusted partner for raw material procurement. Quality, transparency, and reliability.
            </p>
            {/* Social Icons */}
            <div className="flex gap-4 mt-6">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={index}
                    href="#"
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center hover:bg-amber-500 hover:text-white transition-all duration-300"
                  >
                    <Icon size={18} />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="text-sm font-bold text-amber-600 uppercase tracking-widest mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-600 hover:text-amber-600 transition-colors duration-200 text-sm font-medium flex items-center gap-2 group"
                  >
                    <span className="w-0 h-0.5 bg-amber-500 group-hover:w-4 transition-all duration-300" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="text-sm font-bold text-amber-600 uppercase tracking-widest mb-6">
              Company
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-600 hover:text-amber-600 transition-colors text-sm font-medium">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-amber-600 transition-colors text-sm font-medium">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-amber-600 transition-colors text-sm font-medium">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-amber-600 transition-colors text-sm font-medium">
                  Media
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Support */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h4 className="text-sm font-bold text-amber-600 uppercase tracking-widest mb-6">
              Support
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-600 hover:text-amber-600 transition-colors text-sm font-medium">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-amber-600 transition-colors text-sm font-medium">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-amber-600 transition-colors text-sm font-medium">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-amber-600 transition-colors text-sm font-medium">
                  Terms & Conditions
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Newsletter CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-gradient-to-r from-amber-50 to-amber-100 rounded-xl p-8 mb-8 border border-amber-200"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="text-lg font-bold text-gray-900 mb-1">Stay Updated</h4>
              <p className="text-sm text-gray-600">Get the latest updates on new products and offers</p>
            </div>
            <div className="flex w-full md:w-auto gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg border border-amber-300 bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:border-amber-600 text-sm"
              />
              <button className="px-6 py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-lg hover:from-amber-600 hover:to-amber-700 transition-all duration-300 font-bold text-sm flex items-center gap-2">
                <span>Subscribe</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent mb-8" />

        {/* Bottom Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <p className="text-gray-600 text-sm text-center md:text-left">
            © {currentYear} BuildPivot. All Rights Reserved.
          </p>
          
          {/* Policy Links */}
          <div className="flex items-center gap-6">
            <a href="#" className="text-gray-600 hover:text-amber-600 transition-colors text-sm font-medium">
              Privacy Policy
            </a>
            <span className="text-gray-300">|</span>
            <a href="#" className="text-gray-600 hover:text-amber-600 transition-colors text-sm font-medium">
              Terms of Service
            </a>
            <span className="text-gray-300">|</span>
            <a href="#" className="text-gray-600 hover:text-amber-600 transition-colors text-sm font-medium">
              Sitemap
            </a>
          </div>
        </motion.div>
      </div>

      {/* Top Border Accent */}
      <div className="h-1 bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600" />
    </footer>
  );
};

export default Footer;
