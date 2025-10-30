import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi';
import { toast } from 'react-toastify';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Message sent! We\'ll get back to you soon ✨');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-6xl font-playfair font-bold mb-4 text-gray-900 dark:text-white">
            Get In Touch
          </h1>
          <p className="text-2xl text-gray-700 dark:text-gray-300 font-cormorant font-medium">
            We'd love to hear from you
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="card-luxury p-8"
          >
            <h2 className="text-3xl font-playfair font-bold mb-6 text-gray-900 dark:text-white">
              Send us a Message
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-800 dark:text-gray-200">Your Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-rose-gold/30 rounded-lg focus:outline-none focus:border-rose-gold bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-800 dark:text-gray-200">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-rose-gold/30 rounded-lg focus:outline-none focus:border-rose-gold bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-800 dark:text-gray-200">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-rose-gold/30 rounded-lg focus:outline-none focus:border-rose-gold bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  placeholder="Enter your phone"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-800 dark:text-gray-200">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full px-4 py-3 border border-rose-gold/30 rounded-lg focus:outline-none focus:border-rose-gold resize-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  placeholder="Tell us how we can help you"
                ></textarea>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full btn-luxury flex items-center justify-center gap-2"
              >
                <FiSend />
                Send Message
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="card-luxury p-8">
              <h2 className="text-3xl font-playfair font-bold mb-6 text-gray-900 dark:text-white">
                Contact Information
              </h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-rose-gold/10 rounded-lg">
                    <FiMapPin className="text-2xl text-rose-gold" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1 text-gray-900 dark:text-white">Visit Us</h3>
                    <p className="text-gray-700 dark:text-gray-300">
                      123 Luxury Avenue<br />
                      Mumbai, Maharashtra 400001<br />
                      India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-rose-gold/10 rounded-lg">
                    <FiPhone className="text-2xl text-rose-gold" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1 text-gray-900 dark:text-white">Call Us</h3>
                    <p className="text-gray-700 dark:text-gray-300">
                      +91 98765 43210<br />
                      +91 12345 67890
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-rose-gold/10 rounded-lg">
                    <FiMail className="text-2xl text-rose-gold" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1 text-gray-900 dark:text-white">Email Us</h3>
                    <p className="text-gray-700 dark:text-gray-300">
                      contact@rohillajewels.com<br />
                      support@rohillajewels.com
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="card-luxury p-8">
              <h3 className="text-2xl font-playfair font-bold mb-4 text-gray-900 dark:text-white">
                Business Hours
              </h3>
              <div className="space-y-2 text-gray-700 dark:text-gray-300">
                <div className="flex justify-between">
                  <span>Monday - Friday:</span>
                  <span className="font-semibold">10:00 AM - 8:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday:</span>
                  <span className="font-semibold">10:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday:</span>
                  <span className="font-semibold">Closed</span>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="card-luxury p-4 h-64 bg-gradient-to-br from-rose-gold/20 to-champagne/30 flex items-center justify-center">
              <p className="text-gray-700 dark:text-gray-300 text-center font-medium">
                🗺️ Interactive Map<br />
                <span className="text-sm">(Integrate Google Maps or Mapbox here)</span>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
