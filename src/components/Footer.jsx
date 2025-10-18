import React from "react";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          {/* Logo & Newsletter */}
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left gap-4">
            <div className="bg-pink-500 text-white px-6 py-3 rounded-md text-2xl font-bold">
              Logo
            </div>

            {/* Social Icons */}
            <div className="flex gap-3 justify-center sm:justify-start">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="bg-pink-500 w-10 h-10 rounded flex items-center justify-center hover:bg-pink-600 transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="bg-pink-500 w-10 h-10 rounded flex items-center justify-center hover:bg-pink-600 transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="bg-pink-500 w-10 h-10 rounded flex items-center justify-center hover:bg-pink-600 transition-colors"
              >
                <Twitter size={20} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="bg-pink-500 w-10 h-10 rounded flex items-center justify-center hover:bg-pink-600 transition-colors"
              >
                <Linkedin size={20} />
              </a>
            </div>

            {/* Newsletter CTA */}
            <Link to="/newsletter"
              href="/newsletter-signup"
              className="bg-pink-500 text-white px-6 py-3 rounded-md font-semibold hover:bg-pink-600 transition-colors mt-2 block text-center"
            >
              Join our Newsletter
            </Link>
          </div>

          {/* SHOP Column */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-gray-300">SHOP</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/retail_shop" className="text-gray-400 hover:text-white">
                  Retail Shop
                </Link>
              </li>
              <li>
                <Link to="/trade" className="text-gray-400 hover:text-white">
                  Trade
                </Link>
              </li>
              <li>
                <Link to="/custom" className="text-gray-400 hover:text-white">
                  Custom
                </Link>
              </li>
              <li>
                <Link to="/modern_rugs" className="text-gray-400 hover:text-white">
                  Modern Rugs
                </Link>
              </li>
              <li>
                <Link to="/traditional_rugs" className="text-gray-400 hover:text-white">
                  Traditional Rugs
                </Link>
              </li>
              <li>
                <Link to="/dhurries" className="text-gray-400 hover:text-white">
                  Dhurries (Flat weave)
                </Link>
              </li>
              <li>
                <Link to="b_stock" className="text-gray-400 hover:text-white">
                  B-Stock (factory outlet)
                </Link>
              </li>
            </ul>
          </div>

          {/* SUPPORT Column */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-gray-300">SUPPORT</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-white">
                  Contact us
                </Link>
              </li>
              <li>
                <Link to="/faqs" className="text-gray-400 hover:text-white">
                  FAQs
                </Link>
              </li>
              <li>
                <Link to="/shippingreturns" className="text-gray-400 hover:text-white">
                  Shipping & Returns
                </Link>
              </li>
              <li>
                <Link to="rugscare" className="text-gray-400 hover:text-white">
                  Rugs Care
                </Link>
              </li>
              <li>
                <Link to="/learnmore" className="text-gray-400 hover:text-white">
                  Learn More
                </Link>
              </li>
            </ul>
          </div>

          {/* ABOUT US Column */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-gray-300">ABOUT US</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="Our_Story" className="text-gray-400 hover:text-white">
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="associates" className="text-gray-400 hover:text-white">
                  Associates
                </Link>
              </li>
              <li>
                <Link to="/craftmanship" className="text-gray-400 hover:text-white">
                  Craftsmanship
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-700 pt-6 text-sm text-center text-gray-400">
          <p>
            <Link to="/productdetail" className="hover:text-white">
              Terms
            </Link>{" "}
            |{" "}
            <Link to="/privacy" className="hover:text-white">
              Privacy
            </Link>{" "}
            | <span>© 2025 RugsEra</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
