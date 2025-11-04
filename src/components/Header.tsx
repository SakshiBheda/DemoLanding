import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const categories = [
    {
      name: "Steel",
      items: ["Mild Steel", "Stainless Steel", "High-Tensile Steel", "Coated Steel"],
    },
    {
      name: "Cement & Allied",
      items: ["Portland Cement", "Ready Mix Concrete", "Cement Additives", "Concrete Blocks"],
    },
    {
      name: "Bitumen",
      items: ["Bitumen Grade 60", "Bitumen Grade 80", "Polymer Modified Bitumen", "Bitumen Emulsion"],
    },
    {
      name: "Tiles & Surfaces",
      items: ["Ceramic Tiles", "Marble Tiles", "Granite Tiles", "Porcelain Tiles"],
    },
    {
      name: "Electrical",
      items: ["Cables & Wires", "Switchgear", "Lighting Solutions", "Control Panels"],
    },
    {
      name: "Plumbing",
      items: ["PVC Pipes", "HDPE Pipes", "Fittings", "Water Tanks"],
    },
  ];

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About Us", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-amber-100"
          : "bg-white border-b border-amber-50"
      }`}
    >
      <div className="container mx-auto px-4">
        {/* Top Navigation Bar */}
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center flex-shrink-0"
          >
            <h1 className="text-3xl font-bold bg-gradient-to-r from-amber-500 to-amber-600 bg-clip-text text-transparent">
              BuildPivot
            </h1>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-4 py-2 text-gray-700 hover:text-amber-600 hover:bg-amber-50 rounded-md transition-all duration-200 font-medium text-sm"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Side Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            <button className="px-4 py-2 text-gray-700 hover:text-amber-600 hover:bg-amber-50 rounded-md transition-all duration-200 font-medium text-sm">
              Easy Finance
            </button>
            <button className="px-4 py-2 text-gray-700 hover:text-amber-600 hover:bg-amber-50 rounded-md transition-all duration-200 font-medium text-sm">
              Sell With Us
            </button>
            <Button
              size="sm"
              className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white px-6 py-2 shadow-lg shadow-amber-500/30"
            >
              Submit Enquiry
            </Button>
            <button className="px-4 py-2 text-gray-700 hover:text-amber-600 border border-amber-200 hover:bg-amber-50 rounded-md transition-all duration-200 font-medium text-sm">
              Login
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-gray-700 hover:text-amber-600 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Categories Dropdown Bar - Desktop */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="hidden lg:flex items-center space-x-1 pb-4 border-t border-amber-100"
        >
          <span className="text-xs font-bold text-amber-600 uppercase tracking-wider mr-2 pt-2">
            Categories:
          </span>
          <div className="flex flex-wrap gap-1 pt-2">
            {categories.map((category) => (
              <div
                key={category.name}
                className="relative group"
                onMouseEnter={() => setOpenDropdown(category.name)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button className="flex items-center gap-1 px-3 py-1.5 text-sm text-gray-700 hover:bg-amber-100 hover:text-amber-700 rounded-md transition-all duration-200 font-medium group-hover:text-amber-600">
                  {category.name}
                  <ChevronDown 
                    size={16} 
                    className={`transition-transform duration-300 ${
                      openDropdown === category.name ? "rotate-180 text-amber-600" : ""
                    }`} 
                  />
                </button>

                {/* Dropdown Menu */}
                <AnimatePresence>
                  {openDropdown === category.name && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 mt-0 w-48 bg-white rounded-lg shadow-xl border border-amber-100 py-2 z-50"
                    >
                      {category.items.map((item) => (
                        <a
                          key={item}
                          href="#"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-amber-600 transition-all duration-150 font-medium"
                        >
                          {item}
                        </a>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white border-t border-amber-100"
          >
            <div className="px-4 py-4 space-y-3">
              {/* Main Navigation Links */}
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block px-4 py-2 text-gray-700 hover:text-amber-600 hover:bg-amber-50 rounded-md transition-all duration-200 font-medium"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}

              {/* Mobile Categories */}
              <div className="pt-4 border-t border-amber-100">
                <h3 className="px-4 py-2 text-xs font-bold text-amber-600 uppercase tracking-wider">
                  Categories
                </h3>
                <div className="space-y-1">
                  {categories.map((category) => (
                    <div key={category.name} className="px-2">
                      <button
                        onClick={() =>
                          setOpenDropdown(
                            openDropdown === category.name ? null : category.name
                          )
                        }
                        className="w-full flex items-center justify-between px-3 py-2 text-sm text-gray-700 hover:text-amber-600 hover:bg-amber-50 rounded-md transition-all duration-200 font-medium"
                      >
                        {category.name}
                        <ChevronDown
                          size={16}
                          className={`transition-transform duration-300 ${
                            openDropdown === category.name ? "rotate-180 text-amber-600" : ""
                          }`}
                        />
                      </button>

                      {/* Mobile Dropdown */}
                      <AnimatePresence>
                        {openDropdown === category.name && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2 }}
                            className="pl-4 space-y-1"
                          >
                            {category.items.map((item) => (
                              <a
                                key={item}
                                href="#"
                                className="block px-3 py-2 text-sm text-gray-600 hover:text-amber-600 hover:bg-amber-50 rounded-md transition-all duration-200"
                                onClick={() => setIsMobileMenuOpen(false)}
                              >
                                {item}
                              </a>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mobile Action Buttons */}
              <div className="pt-4 border-t border-amber-100 space-y-2">
                <button className="w-full px-4 py-2 text-gray-700 hover:text-amber-600 hover:bg-amber-50 rounded-md transition-all duration-200 font-medium text-sm">
                  Easy Finance
                </button>
                <button className="w-full px-4 py-2 text-gray-700 hover:text-amber-600 hover:bg-amber-50 rounded-md transition-all duration-200 font-medium text-sm">
                  Sell With Us
                </button>
                <Button
                  size="sm"
                  className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white shadow-lg shadow-amber-500/30"
                >
                  Submit Enquiry
                </Button>
                <button className="w-full px-4 py-2 text-gray-700 hover:text-amber-600 border border-amber-200 hover:bg-amber-50 rounded-md transition-all duration-200 font-medium text-sm">
                  Login
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
