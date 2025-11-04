import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">BuildMart</h3>
            <p className="text-background/80">
              Your trusted partner for construction materials procurement
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#home"
                  className="text-background/80 hover:text-background transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#products"
                  className="text-background/80 hover:text-background transition-colors"
                >
                  Products
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="text-background/80 hover:text-background transition-colors"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-background/80 hover:text-background transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Connect With Us</h4>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-background/80 hover:text-background transition-colors"
              >
                <Facebook size={24} />
              </a>
              <a
                href="#"
                className="text-background/80 hover:text-background transition-colors"
              >
                <Twitter size={24} />
              </a>
              <a
                href="#"
                className="text-background/80 hover:text-background transition-colors"
              >
                <Linkedin size={24} />
              </a>
              <a
                href="#"
                className="text-background/80 hover:text-background transition-colors"
              >
                <Instagram size={24} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 text-center">
          <p className="text-background/80">
            © {currentYear} BuildMart. All Rights Reserved.
          </p>
          <div className="mt-2 space-x-4">
            <a
              href="#"
              className="text-background/80 hover:text-background transition-colors text-sm"
            >
              Privacy Policy
            </a>
            <span className="text-background/60">|</span>
            <a
              href="#"
              className="text-background/80 hover:text-background transition-colors text-sm"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
