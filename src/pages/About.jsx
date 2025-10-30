import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-6xl font-playfair font-bold mb-4 text-gray-900 dark:text-white">
            Our Story
          </h1>
          <p className="text-2xl text-gray-700 dark:text-gray-300 font-cormorant font-medium max-w-3xl mx-auto">
            Crafting timeless elegance and defining luxury since the beginning
          </p>
        </motion.div>

        {/* Brand Story */}
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center"
          >
            <div>
              <h2 className="text-4xl font-playfair font-bold mb-6 text-gray-900 dark:text-white">
                Rohilla Jewels Legacy
              </h2>
              <p className="text-lg text-gray-800 dark:text-gray-200 leading-relaxed mb-4 font-medium">
                Rohilla Jewels was born from a passion for creating extraordinary pieces that 
                transcend time. Each jewelry piece we craft tells a unique story of artistry, 
                precision, and unwavering commitment to excellence.
              </p>
              <p className="text-lg text-gray-800 dark:text-gray-200 leading-relaxed font-medium">
                Our master craftsmen blend traditional techniques with modern innovation, 
                ensuring every piece is not just jewelry, but a timeless treasure that 
                celebrates life's most precious moments.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="h-96 bg-gradient-to-br from-rose-gold via-champagne to-pearl-white rounded-xl shadow-2xl flex items-center justify-center">
              <span className="text-9xl">💎</span>
            </div>
          </motion.div>
        </div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-4xl font-playfair font-bold text-center mb-12 text-gray-900 dark:text-white">
            Our Journey
          </h2>
          <div className="space-y-8">
            {[
              { year: '2020', title: 'The Beginning', desc: 'Founded with a vision to redefine luxury jewelry' },
              { year: '2021', title: 'Expansion', desc: 'Opened flagship stores in major cities' },
              { year: '2023', title: 'Innovation', desc: 'Launched 3D visualization technology' },
              { year: '2024', title: 'Global Reach', desc: 'Serving customers worldwide with excellence' }
            ].map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-8"
              >
                <div className="w-24 h-24 rounded-full luxury-gradient flex items-center justify-center text-white font-bold text-xl">
                  {milestone.year}
                </div>
                <div className="flex-1 card-luxury p-6">
                  <h3 className="text-2xl font-playfair font-bold mb-2 text-gray-900 dark:text-white">{milestone.title}</h3>
                  <p className="text-gray-700 dark:text-gray-300 font-medium">{milestone.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-4xl font-playfair font-bold text-center mb-12 text-gray-900 dark:text-white">
            Our Values
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: '✨', title: 'Excellence', desc: 'Uncompromising quality in every piece' },
              { icon: '🎨', title: 'Artistry', desc: 'Master craftsmanship meets innovation' },
              { icon: '💖', title: 'Passion', desc: 'Creating treasures that tell your story' }
            ].map((value, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="card-luxury p-8 text-center"
              >
                <div className="text-6xl mb-4">{value.icon}</div>
                <h3 className="text-2xl font-playfair font-bold mb-3 text-gray-900 dark:text-white">{value.title}</h3>
                <p className="text-gray-700 dark:text-gray-300 font-medium">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
