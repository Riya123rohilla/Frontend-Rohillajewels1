import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaTwitter, FaPinterest } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-luxury-black pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-3xl font-playfair font-bold mb-4 text-gray-900 dark:text-white drop-shadow-lg">
              💎 Rohilla Jewels
            </h3>
            <p className="text-gray-700 dark:text-gray-300 mb-4 font-cormorant font-medium">
              Shine Beyond Time - Crafting timeless elegance since our inception.
            </p>
            <div className="flex space-x-4">
              {[
                { Icon: FaFacebook, link: '#' },
                { Icon: FaInstagram, link: '#' },
                { Icon: FaTwitter, link: '#' },
                { Icon: FaPinterest, link: '#' }
              ].map(({ Icon, link }, index) => (
                <motion.a
                  key={index}
                  href={link}
                  whileHover={{ scale: 1.2, color: '#d4a574' }}
                  className="text-2xl text-gray-700 dark:text-gray-300 hover:text-rose-600 dark:hover:text-rose-400 transition-colors"
                >
                  <Icon />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-playfair font-semibold mb-4 text-gray-900 dark:text-white">Quick Links</h4>
            <ul className="space-y-2">
              {['Home', 'Shop', 'About', 'Contact'].map((item) => (
                <li key={item}>
                  <Link
                    to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                    className="text-gray-700 dark:text-gray-300 hover:text-rose-600 dark:hover:text-rose-400 transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-xl font-playfair font-semibold mb-4 text-gray-900 dark:text-white">Categories</h4>
            <ul className="space-y-2">
              {['Rings', 'Necklaces', 'Earrings', 'Bracelets'].map((category) => (
                <li key={category}>
                  <Link
                    to={`/shop?category=${category}`}
                    className="text-gray-700 dark:text-gray-300 hover:text-rose-600 dark:hover:text-rose-400 transition-colors"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-playfair font-semibold mb-4 text-gray-900 dark:text-white">Contact Us</h4>
            <ul className="space-y-2 text-gray-700 dark:text-gray-300">
              <li>📍 123 Luxury Avenue, Mumbai</li>
              <li>📞 +91 98765 43210</li>
              <li>✉️ contact@rohillajewels.com</li>
              <li>⏰ Mon-Sat: 10AM - 8PM</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-300 dark:border-rose-gold/20 pt-8 text-center">
          <p className="text-gray-700 dark:text-gray-300 font-cormorant font-medium">
            © {new Date().getFullYear()} Rohilla Jewels. All rights reserved. | Crafted with ✨ & 💎
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
