import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useProducts } from '../hooks/useProducts';
import ProductCard from '../components/ProductCard';
import JewelryViewer3D from '../components/JewelryViewer3D';
import Loader from '../components/Loader';

const Home = () => {
  const { products, loading } = useProducts({ featured: true });

  if (loading) return <Loader />;

  return (
    <div className="min-h-screen">
      {/* Hero Section with 3D Model */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-pearl-white via-champagne to-rose-gold/20">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyMTIsIDE2NSwgMTE2LCAwLjEpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"></div>
        
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center relative z-10">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center md:text-left"
          >
            <motion.h1
              className="text-6xl md:text-7xl font-playfair font-bold mb-6 text-gray-900 dark:text-white drop-shadow-lg"
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ repeat: Infinity, duration: 3 }}
            >
              Shine Beyond Time
            </motion.h1>
            <p className="text-2xl md:text-3xl font-cormorant text-gray-800 dark:text-gray-200 mb-4 font-bold">
              By Rohilla Jewels
            </p>
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-8 max-w-lg font-medium">
              Discover exquisite jewelry pieces crafted with precision, passion, and timeless elegance. 
              Each piece tells a story of luxury and sophistication.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link to="/shop" className="btn-luxury">
                Explore Collection
              </Link>
              <Link
                to="/about"
                className="px-6 py-3 border-2 border-rose-gold text-rose-gold font-semibold rounded-lg hover:bg-rose-gold hover:text-white transition-all duration-300"
              >
                Our Story
              </Link>
            </div>
          </motion.div>

          {/* 3D Model */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="animate-float">
              <JewelryViewer3D />
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <div className="text-rose-gold text-4xl">↓</div>
        </motion.div>
      </section>

      {/* Featured Products */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-5xl font-playfair font-bold mb-4 text-gray-900 dark:text-white">
              Featured Collection
            </h2>
            <p className="text-xl text-gray-700 dark:text-gray-300 font-cormorant font-medium">
              Handpicked treasures that define luxury
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products.slice(0, 8).map((product, index) => (
              <motion.div
                key={product._id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/shop" className="btn-luxury text-lg">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-br from-rose-gold/10 to-champagne/20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: '💎', title: 'Premium Quality', desc: 'Certified diamonds and precious metals' },
              { icon: '🚚', title: 'Free Shipping', desc: 'On orders above ₹50,000' },
              { icon: '✨', title: 'Lifetime Service', desc: 'Free cleaning and maintenance' }
            ].map((feature, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="card-luxury text-center p-8"
              >
                <div className="text-6xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-playfair font-bold mb-2 text-rose-gold">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
